#!/usr/bin/env python3
"""Sync peer-reviewed publications from NCBI My Bibliography.

Fetches https://www.ncbi.nlm.nih.gov/myncbi/1lUZy2uCOymkh/bibliography/public/
and updates PUBLICATIONS.md, app.js (CV_DATA.publications), and index.html
(publication counts and app.js cache-buster) when changes are detected.
"""

from __future__ import annotations

import datetime as dt
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

NCBI_URL = "https://www.ncbi.nlm.nih.gov/myncbi/1lUZy2uCOymkh/bibliography/public/"
ROOT = Path(__file__).resolve().parent.parent
PUBS_MD = ROOT / "PUBLICATIONS.md"
APP_JS = ROOT / "app.js"
INDEX_HTML = ROOT / "index.html"


def fetch_html(url: str) -> str:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; CVsite-Sync/1.0)"},
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", errors="replace")


def normalize_title(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", title.lower())


def parse_page_count(raw_html: str) -> int:
    m = re.search(r"Enter page number\s*</[^>]+>\s*of\s*(\d+)", raw_html, re.I)
    if m:
        return int(m.group(1))
    m2 = re.search(r"\bof\s+(\d+)\b", raw_html)
    if m2 and int(m2.group(1)) < 50:
        return int(m2.group(1))
    return 1


def clean_spaces(text: str) -> str:
    text = html.unescape(re.sub(r"<[^>]+>", " ", text))
    text = re.sub(r"\s+", " ", text).strip()
    text = re.sub(r"\s+([.,;:])", r"\1", text)
    text = re.sub(r"(\d)\s+\(", r"\1(", text)
    text = re.sub(r"\(\s+", "(", text)
    text = re.sub(r"\s+\)", ")", text)
    text = re.sub(r"\s+:", ":", text)
    return text


def parse_citations_from_html(raw_html: str) -> list[dict]:
    blocks = re.split(r'<input id="cit\d+"[^>]*>', raw_html)[1:]
    citations: list[dict] = []

    for block in blocks:
        end = block.find("</li>")
        if end != -1:
            block = block[:end]

        # Extract PMID if present
        pmid_m = re.search(r"PubMed\s+PMID:\s*(\d+)", clean_spaces(block))
        pmid = pmid_m.group(1) if pmid_m else ""

        pmcid_m = re.search(r"PubMed\s+Central\s+PMCID:\s*(PMC\d+)", clean_spaces(block))
        pmcid = pmcid_m.group(1) if pmcid_m else ""

        doi_m = re.search(r"doi:\s*(\S+)", clean_spaces(block), re.I)
        doi = doi_m.group(1).rstrip(".") if doi_m else ""

        text = clean_spaces(block)
        # Strip leading "select " label and trailing action text
        text = re.sub(r"^select\s+", "", text, flags=re.I)
        text = re.sub(r"\s*What would you like to do\?.*$", "", text)

        # Split authors, title, and journal/citation details
        # Pattern: "<Authors>. <Title>. <Journal>. <Date/Vol/Pages>..."
        # Handle titles ending in "?" as well as "."
        m = re.match(r"^([^.]+?)\.\s+(.+?[.?!])\s+(.+)$", text)
        if not m:
            continue

        authors = m.group(1).strip() + "."
        title = m.group(2).strip().rstrip(".")
        rest = m.group(3).strip()

        # Journal is the first sentence of rest
        jm = re.match(r"^([^.]+?)\.\s*(.*)$", rest)
        if jm:
            journal = jm.group(1).strip()
            details = jm.group(2).strip()
        else:
            journal = rest
            details = ""

        # Year & Month (from print/collection date before ';')
        date_part = details.split(";", 1)[0]
        ym = re.search(r"\b(20\d{2}|19\d{2})\b", date_part) or re.search(
            r"\b(20\d{2}|19\d{2})\b", details
        )
        year = ym.group(1) if ym else ""

        month_map = {
            "jan": 1, "feb": 2, "mar": 3, "apr": 4, "may": 5, "jun": 6,
            "jul": 7, "aug": 8, "sep": 9, "oct": 10, "nov": 11, "dec": 12,
        }
        month = 0
        mm = re.search(
            r"\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\b",
            date_part,
            re.I,
        )
        if mm:
            month = month_map[mm.group(1).lower()]

        # Short volume/issue/pages (before doi/Epub/eCollection/PubMed)
        short_details = re.split(
            r"\s*(?:doi:|Epub|eCollection|PubMed|Review\.)", details, maxsplit=1
        )[0].strip().rstrip(".")
        # Remove leading date part like "2026 Apr-Jun;" or "2024/11 ;"
        vol_pages = re.sub(r"^\d{4}(?:[/\sA-Za-z-]+)?;\s*", "", short_details).strip()
        vol_pages = re.sub(r"^:\s*", "", vol_pages).replace("-", "–")
        is_review = bool(re.search(r"\bReview\.", details))

        citations.append(
            {
                "title": title,
                "authors": authors,
                "journal": journal,
                "details": short_details,
                "vol_pages": vol_pages,
                "year": year,
                "month": month,
                "doi": doi,
                "pmid": pmid,
                "pmcid": pmcid,
                "is_review": is_review,
            }
        )

    return citations


def enrich_citation_from_pubmed(cit: dict) -> None:
    """If an NCBI My Bibliography entry lacks a PMID but has a DOI, fill gaps via PubMed E-utilities."""
    if cit["pmid"] or not cit["doi"]:
        return
    try:
        doi_q = urllib.request.quote(f"{cit['doi']}[DOI]")
        esearch_url = (
            f"https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi"
            f"?db=pubmed&term={doi_q}&retmode=json"
        )
        ids = json.loads(fetch_html(esearch_url)).get("esearchresult", {}).get("idlist", [])
        if not ids:
            return
        pmid = ids[0]
        esummary_url = (
            f"https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi"
            f"?db=pubmed&id={pmid}&retmode=json"
        )
        rec = json.loads(fetch_html(esummary_url)).get("result", {}).get(pmid)
        if not rec:
            return

        cit["pmid"] = pmid
        if rec.get("source"):
            cit["journal"] = rec["source"]
        if rec.get("authors"):
            names = [a["name"] for a in rec["authors"] if a.get("name")]
            if names:
                cit["authors"] = ", ".join(names) + "."
        if rec.get("title"):
            cit["title"] = rec["title"].strip().rstrip(".")

        pubdate = rec.get("pubdate", "")
        ym = re.search(r"\b(20\d{2}|19\d{2})\b", pubdate)
        if ym:
            cit["year"] = ym.group(1)
        month_map = {
            "jan": 1, "feb": 2, "mar": 3, "apr": 4, "may": 5, "jun": 6,
            "jul": 7, "aug": 8, "sep": 9, "oct": 10, "nov": 11, "dec": 12,
        }
        mm = re.search(r"\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\b", pubdate, re.I)
        if mm:
            cit["month"] = month_map[mm.group(1)[:3].lower()]
            date_str = f"{cit['year']} {mm.group(1)[:3].title()}"
        else:
            date_str = cit["year"]

        vol = rec.get("volume", "")
        issue = rec.get("issue", "")
        pages = rec.get("pages", "")
        if not pages:
            eloc_m = re.search(r"pii:\s*([^.\s]+)", rec.get("elocationid", ""), re.I)
            if eloc_m:
                pages = eloc_m.group(1)

        vol_issue = f"{vol}({issue})" if vol and issue else vol
        vol_pages = f"{vol_issue}:{pages}" if vol_issue and pages else (vol_issue or pages)
        if vol_pages:
            cit["vol_pages"] = vol_pages.replace("-", "–")
            cit["details"] = f"{date_str}; {vol_pages}" if date_str else vol_pages
        elif date_str:
            cit["details"] = date_str
    except Exception:
        pass


def fetch_all_citations() -> list[dict]:
    first_html = fetch_html(NCBI_URL)
    total_pages = parse_page_count(first_html)
    all_citations = parse_citations_from_html(first_html)

    for page in range(2, total_pages + 1):
        page_html = fetch_html(f"{NCBI_URL}?page={page}")
        all_citations.extend(parse_citations_from_html(page_html))

    for cit in all_citations:
        enrich_citation_from_pubmed(cit)

    # Sort strictly newest to oldest by (year, month, pmid)
    all_citations.sort(
        key=lambda c: (
            int(c["year"]) if c["year"].isdigit() else 0,
            c["month"],
            int(c["pmid"]) if c["pmid"].isdigit() else 0,
        ),
        reverse=True,
    )
    return all_citations


def load_existing_eyebrows(app_js_text: str) -> dict[str, str]:
    eyebrows: dict[str, str] = {}
    m = re.search(r"publications:\s*\[([\s\S]*?)\n  \],", app_js_text)
    if not m:
        return eyebrows
    for obj in re.finditer(r"\{([\s\S]*?)\}", m.group(1)):
        body = obj.group(1)
        tm = re.search(r'title:\s*"((?:\\.|[^"\\])*)"', body)
        em = re.search(r'eyebrow:\s*"((?:\\.|[^"\\])*)"', body)
        if tm and em:
            title_val = json.loads(f'"{tm.group(1)}"')
            eyebrow_val = json.loads(f'"{em.group(1)}"')
            eyebrows[normalize_title(title_val)] = eyebrow_val
    return eyebrows


def infer_eyebrow(cit: dict) -> str:
    t = cit["title"].lower()
    authors_clean = cit["authors"].rstrip(".")
    author_list = [a.strip() for a in authors_clean.split(",")]
    is_first = bool(author_list and author_list[0].startswith("Cohen A"))
    is_senior = bool(len(author_list) > 1 and author_list[-1].startswith("Cohen A"))

    topic = "Peer-Reviewed"
    if "bronchoscopic lung volume reduction" in t or "zephyr" in t:
        topic = "BLVR"
    elif "artificial intelligence" in t or "machine learning" in t:
        topic = "Artificial Intelligence"
    elif "augmented reality" in t:
        topic = "Augmented Reality"
    elif "lung cancer screening" in t:
        topic = "Lung Cancer Screening"
    elif "lung cancer" in t or "lymph node" in t:
        topic = "Lung Cancer"
    elif "stent" in t:
        topic = "Airway Stenting"
    elif "ultrasound" in t:
        topic = "Lung Ultrasound"
    elif "bronchoscop" in t:
        topic = "Interventional Bronchoscopy"

    if cit["is_review"] and topic != "Peer-Reviewed":
        return f"{topic} · Review"
    if is_first:
        return "First Author" if topic == "Peer-Reviewed" else f"{topic} · First Author"
    if is_senior and topic != "Peer-Reviewed":
        return f"{topic} · Senior Author"
    return topic


def bold_cohen_md(authors: str) -> str:
    return re.sub(r"\b(Cohen A\b)", r"**\1**", authors)


def bold_cohen_html(authors: str) -> str:
    # Truncate very long consortium author lists (> 25 authors) after Cohen A for readability
    parts = [p.strip() for p in authors.rstrip(".").split(",")]
    if len(parts) > 25:
        cohen_idx = next((i for i, p in enumerate(parts) if p.startswith("Cohen A")), -1)
        if cohen_idx != -1:
            parts = parts[: cohen_idx + 1] + ["et al"]
    joined = ", ".join(parts) + "."
    return re.sub(r"\b(Cohen A\b)", r"<strong>\1</strong>", joined)


def build_publications_md(citations: list[dict]) -> str:
    lines = [
        "# Publications — Avi Cohen, MD",
        "",
        f"> Source: [NCBI My Bibliography]({NCBI_URL})",
        f"> Total: {len(citations)} peer-reviewed publications (newest to oldest)",
        "",
    ]
    for idx, c in enumerate(citations, 1):
        indent = "   " if idx < 10 else "    "
        review_suffix = " (Review)" if c["is_review"] else ""
        lines.append(f"{idx}. **{c['title']}.**")
        lines.append(f"{indent}{bold_cohen_md(c['authors'])}")
        lines.append(f"{indent}*{c['journal']}*. {c['details']}.{review_suffix}")
        meta_parts = []
        if c["doi"]:
            meta_parts.append(f"DOI: `{c['doi']}`")
        if c["pmid"]:
            meta_parts.append(
                f"PMID: [{c['pmid']}](https://pubmed.ncbi.nlm.nih.gov/{c['pmid']}/)"
            )
        if c["pmcid"]:
            meta_parts.append(f"PMCID: `{c['pmcid']}`")
        if meta_parts:
            lines.append(f"{indent}" + " · ".join(meta_parts))
        lines.append("")
    return "\n".join(lines)


def build_app_js_publications(citations: list[dict], existing_eyebrows: dict[str, str]) -> str:
    entries = []
    for c in citations:
        eyebrow = existing_eyebrows.get(normalize_title(c["title"]), infer_eyebrow(c))
        venue_parts = [c["journal"]]
        if c["vol_pages"]:
            venue_parts.append(c["vol_pages"])
        if c["pmid"]:
            venue_parts.append(f"PMID {c['pmid']}")
        venue = " · ".join(venue_parts)

        entry = (
            "    {\n"
            f"      title: {json.dumps(c['title'], ensure_ascii=False)},\n"
            f"      authors: {json.dumps(bold_cohen_html(c['authors']), ensure_ascii=False)},\n"
            f"      venue: {json.dumps(venue, ensure_ascii=False)},\n"
            f"      year: {json.dumps(c['year'], ensure_ascii=False)},\n"
            f"      eyebrow: {json.dumps(eyebrow, ensure_ascii=False)}\n"
            "    }"
        )
        entries.append(entry)
    return "  publications: [\n" + ",\n".join(entries) + "\n  ],"


def main() -> int:
    citations = fetch_all_citations()
    if not citations:
        print("Error: No citations parsed from NCBI bibliography.", file=sys.stderr)
        return 1

    app_js_orig = APP_JS.read_text(encoding="utf-8")
    existing_eyebrows = load_existing_eyebrows(app_js_orig)

    # Check if publication set changed (by normalized titles + PMIDs)
    existing_keys = set(existing_eyebrows.keys())
    new_keys = {normalize_title(c["title"]) for c in citations}

    new_pubs_md = build_publications_md(citations)
    new_pubs_js_block = build_app_js_publications(citations, existing_eyebrows)
    app_js_new = re.sub(
        r"  publications:\s*\[[\s\S]*?\n  \],",
        lambda _: new_pubs_js_block,
        app_js_orig,
        count=1,
    )

    index_orig = INDEX_HTML.read_text(encoding="utf-8")
    count = len(citations)
    index_new = re.sub(
        r'(<div class="spec-value">)\d+(</div>\s*<div class="spec-label">Peer-Reviewed Publications</div>)',
        rf"\g<1>{count}\g<2>",
        index_orig,
        count=1,
    )
    index_new = re.sub(
        r'(data-scholarly-tab="publications"[^>]*>Publications \()\d+(\)</button>)',
        rf"\g<1>{count}\g<2>",
        index_new,
        count=1,
    )

    # Only bump cache-buster if app.js actually changed
    if app_js_new != app_js_orig:
        stamp = dt.datetime.now(dt.timezone.utc).strftime("%Y%m%d")
        index_new = re.sub(
            r'(<script src="app\.js\?v=)[^"]+(")',
            rf"\g<1>{stamp}\g<2>",
            index_new,
            count=1,
        )

    changed = False
    if not PUBS_MD.exists() or PUBS_MD.read_text(encoding="utf-8") != new_pubs_md:
        PUBS_MD.write_text(new_pubs_md, encoding="utf-8")
        changed = True
    if app_js_new != app_js_orig:
        APP_JS.write_text(app_js_new, encoding="utf-8")
        changed = True
    if index_new != index_orig:
        INDEX_HTML.write_text(index_new, encoding="utf-8")
        changed = True

    added = len(new_keys - existing_keys)
    print(f"Synced {count} publications from NCBI (new: {added}, changed: {changed}).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
