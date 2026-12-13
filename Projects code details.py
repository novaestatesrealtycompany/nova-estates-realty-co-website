import html
import json
import os
import re
from urllib.parse import quote_plus, urlparse

import pandas as pd
import requests


# ============================================================
# 1. SETTINGS
# ============================================================

SHEET_URL = (
    "https://docs.google.com/spreadsheets/d/1IJvFxsH_WQar_HBeK9agJdQ_o7PoRT3xdh1QAlog30M/edit?gid=2008178137#gid=2008178137"
)

SHEET_NAME = "Properties"
OUTPUT_FILE = "propertiesData.js"
EXPECTED_ROWS = 84

# Column AD is the 30th column in Google Sheets (pandas position 29).
DEVELOPER_COLUMN_INDEX = 29

# Optional Google Cloud API Key (with Google Drive API enabled).
# Leave blank if your Drive folders/files are shared as "Anyone with the link -> Viewer".
GOOGLE_API_KEY = os.environ.get("GOOGLE_API_KEY", "").strip()

# Google Sheet columns checked for the Google Drive folder URL/ID for IMAGES.
IMAGE_FOLDER_COLUMN_CANDIDATES = [
    "Gallery (JSON/Pipe)",
    "Drive Images Folder",
    "Drive Images URL",
    "Images Drive Link",
    "Google Drive Images",
    "Drive Folder",
    "Drive Folder URL",
    "Google Drive Folder",
    "Google Drive Link",
    "Images Folder",
    "Image Folder",
    "Folder",
    "Folder URL",
    "Hero Image URL"
]

# Google Sheet columns checked for the Google Drive folder or file URL/ID for BROCHURES.
BROCHURE_COLUMN_CANDIDATES = [
    "Brochures",
    "Drive Brochure",
    "Drive Brochure URL",
    "Drive Brochure Link",
    "Brochure Drive Link",
    "Google Drive Brochure",
    "Brochure Folder",
    "Brochure",
    "Brochure URL",
    "Brochure Link",
    "PDF Brochure"
]

IMAGE_EXTENSIONS = (
    ".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".svg"
)

BROCHURE_EXTENSIONS = (
    ".pdf", ".doc", ".docx"
)


# ============================================================
# 2. EXPECTED GOOGLE SHEET COLUMNS
# ============================================================

# Only these columns are essential for creating a property record.
# All other fields are optional and will be created as blank columns if absent.
REQUIRED_COLUMNS = [
    "ID",
    "Title",
    "Location Name"
]

OPTIONAL_COLUMNS = [
    "Subtitle",
    "Location Key",
    "Type Key",
    "Type Label",
    "Latitude",
    "Longitude",
    "RERA ID",
    "Price Display",
    "Base Price (Cr)",
    "Status Tag",
    "Vastu Rating",
    "Acres",
    "Towers",
    "Total Units",
    "Possession",
    "Hero Image URL",
    "Video Embed URL",
    "Description",
    "Google Map Embed",
    "Google Map URL",
    "Gallery (JSON/Pipe)",
    "Pricing Matrix (JSON/Pipe)",
    "Connectivity (JSON/Pipe)",
    "Amenities (JSON/Pipe)",
    "Bangalore Zone",
    "Brochures",
    "Developer"
]


# ============================================================
# 3. GOOGLE SHEETS CONNECTION
# ============================================================

def get_csv_url(sheet_url, sheet_name):
    match = re.search(
        r"/spreadsheets/d/([a-zA-Z0-9_-]+)",
        sheet_url
    )

    if not match:
        raise ValueError("Invalid Google Sheets URL.")

    spreadsheet_id = match.group(1)

    return (
        f"https://docs.google.com/spreadsheets/d/"
        f"{spreadsheet_id}/gviz/tq"
        f"?tqx=out:csv&sheet={quote_plus(sheet_name)}"
    )


# ============================================================
# 4. GENERAL HELPER FUNCTIONS
# ============================================================

def clean_text(value, default=""):
    if value is None:
        return default

    if pd.isna(value):
        return default

    return str(value).strip()


def to_float(value, default=0.0):
    value = clean_text(value)

    if not value:
        return default

    try:
        return float(value.replace(",", ""))
    except (ValueError, TypeError):
        return default


def to_int(value, default=0):
    try:
        return int(float(to_float(value, default)))
    except (ValueError, TypeError):
        return default


def clean_url(value):
    value = clean_text(value)
    if not value:
        return ""
    match = re.match(r"^\[.*?\]\((https?://.*?)\)$", value)
    if match:
        return match.group(1).strip()
    return value.strip().strip('"').strip("'")


def normalize_type_key(value):
    value = clean_text(value).lower()

    mapping = {
        "plots": "plot",
        "plot": "plot",
        "residential plots": "plot",

        "apartments": "apartment",
        "apartment": "apartment",
        "flats": "apartment",

        "villas": "villa",
        "villa": "villa",

        "row houses": "row-house",
        "row house": "row-house",

        "commercial": "commercial"
    }

    if value in mapping:
        return mapping[value]

    return re.sub(
        r"[^a-z0-9]+",
        "-",
        value
    ).strip("-")


def format_possession(value):
    value = clean_text(value)

    if not value:
        return ""

    parsed = pd.to_datetime(
        value,
        errors="coerce"
    )

    if not pd.isna(parsed):
        return parsed.strftime("%B %Y")

    return value


def _natural_sort_key(text):
    return [
        int(part) if part.isdigit() else part.lower()
        for part in re.split(r"(\d+)", str(text))
    ]


# ============================================================
# 5. JSON PARSING HELPER
# ============================================================

def try_json(value):
    value = clean_text(value)

    if not value:
        return None

    try:
        return json.loads(value)
    except (json.JSONDecodeError, TypeError):
        return None


# ============================================================
# 6. GOOGLE DRIVE FOLDER, IMAGE & BROCHURE PARSER
# ============================================================

_DRIVE_FOLDER_CACHE = {}

REQUEST_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    )
}


def drive_image_url(file_id):
    """Convert a Google Drive file ID into a direct hotlink image URL."""
    return f"https://lh3.googleusercontent.com/d/{file_id}"


def drive_brochure_view_url(file_id):
    """Convert a Google Drive brochure file ID into a standard view URL."""
    return f"https://drive.google.com/file/d/{file_id}/view"


def drive_brochure_preview_url(file_id):
    """Convert a Google Drive brochure file ID into an embeddable iframe preview URL."""
    return f"https://drive.google.com/file/d/{file_id}/preview"


def extract_drive_file_id(url):
    """Extract a Google Drive file ID from Drive file/view/open/uc URLs."""
    cleaned = clean_url(url)
    if not cleaned:
        return None

    patterns = [
        r"drive\.google\.com/file/d/([a-zA-Z0-9_-]{15,})",
        r"drive\.google\.com/open\?id=([a-zA-Z0-9_-]{15,})",
        r"drive\.google\.com/uc\?(?:[^#]*&)?id=([a-zA-Z0-9_-]{15,})",
        r"drive\.google\.com/thumbnail\?(?:[^#]*&)?id=([a-zA-Z0-9_-]{15,})",
        r"lh3\.googleusercontent\.com/d/([a-zA-Z0-9_-]{15,})"
    ]
    for pattern in patterns:
        match = re.search(pattern, cleaned)
        if match:
            return match.group(1)
    return None


def normalize_image_url(value):
    """Clean an image URL and convert Google Drive file links to direct image URLs."""
    url = clean_url(value)
    if not url:
        return ""
    url = url.strip().strip('"').strip("'").strip()

    drive_file_id = extract_drive_file_id(url)
    if drive_file_id:
        return drive_image_url(drive_file_id)

    return url if re.match(r"^https?://", url, flags=re.IGNORECASE) else ""


def parse_drive_folder_id(spec):
    """
    Parse a Google Drive folder URL or raw folder ID from the sheet.
    Supports:
      - https://drive.google.com/drive/folders/<FOLDER_ID>?usp=drive_link
      - https://drive.google.com/drive/folders/<FOLDER_ID>?usp=sharing
      - https://drive.google.com/drive/u/0/folders/<FOLDER_ID>
      - https://drive.google.com/embeddedfolderview?id=<FOLDER_ID>
      - Raw Google Drive folder ID string
    Returns folder_id string or None.
    """
    cleaned = clean_url(spec).strip().strip('"').strip("'")
    if not cleaned:
        return None

    if cleaned.startswith("[") or cleaned.startswith("{"):
        return None

    if not re.match(r"^https?://", cleaned, flags=re.IGNORECASE):
        if re.fullmatch(r"[a-zA-Z0-9_-]{20,60}", cleaned):
            return cleaned
        return None

    parsed = urlparse(cleaned)
    host = parsed.netloc.lower()
    if "drive.google.com" not in host:
        return None

    folder_match = re.search(r"/folders/([a-zA-Z0-9_-]{15,})", parsed.path)
    if folder_match:
        return folder_match.group(1)

    if "folderview" in parsed.path.lower():
        id_match = re.search(r"(?:^|&)id=([a-zA-Z0-9_-]{15,})", parsed.query)
        if id_match:
            return id_match.group(1)

    return None


def _fetch_drive_folder_via_api(folder_id):
    """Fetch files in a public Drive folder using Google Drive v3 API (if GOOGLE_API_KEY is set)."""
    if not GOOGLE_API_KEY:
        return None

    api_url = "https://www.googleapis.com/drive/v3/files"
    files = []
    page_token = None

    try:
        while True:
            params = {
                "q": f"'{folder_id}' in parents and trashed = false",
                "fields": "nextPageToken, files(id, name, mimeType)",
                "pageSize": 1000,
                "key": GOOGLE_API_KEY
            }
            if page_token:
                params["pageToken"] = page_token

            resp = requests.get(api_url, params=params, timeout=15)
            resp.raise_for_status()
            payload = resp.json()
            files.extend(payload.get("files", []))
            page_token = payload.get("nextPageToken")
            if not page_token:
                break
        return files
    except Exception as error:
        print(f"WARNING: Drive API lookup failed for '{folder_id}', falling back to public HTML view: {error}")
        return None


def _fetch_drive_folder_via_embedded_view(folder_id):
    """
    Fetch all files in a public Google Drive folder without requiring an API key
    by parsing Google Drive's public embeddedfolderview HTML.
    """
    embed_url = f"https://drive.google.com/embeddedfolderview?id={folder_id}#list"
    try:
        resp = requests.get(embed_url, headers=REQUEST_HEADERS, timeout=20)
        resp.raise_for_status()
        page_html = resp.text
    except Exception as error:
        print(f"WARNING: Could not fetch Google Drive folder '{folder_id}': {error}")
        return None

    files = []
    seen_ids = set()

    entry_blocks = re.split(r'<div class="flip-entry" id="entry-', page_html)[1:]
    for block in entry_blocks:
        id_match = re.match(r'([a-zA-Z0-9_-]+)"', block)
        title_match = re.search(
            r'<div class="flip-entry-title"[^>]*>(.*?)</div>',
            block,
            flags=re.DOTALL
        )
        if not id_match or not title_match:
            continue

        file_id = id_match.group(1).strip()
        raw_name = re.sub(r"<[^>]+>", "", title_match.group(1))
        file_name = html.unescape(raw_name).strip()

        if file_id and file_name and file_id not in seen_ids:
            seen_ids.add(file_id)
            mime_type = ""
            if "icon_10_pdf" in block or file_name.lower().endswith(".pdf"):
                mime_type = "application/pdf"
            elif "icon_11_image" in block or file_name.lower().endswith(IMAGE_EXTENSIONS):
                mime_type = "image/*"
            files.append({
                "id": file_id,
                "name": file_name,
                "mimeType": mime_type
            })

    if not files:
        for match in re.finditer(
            r'href="https://drive\.google\.com/file/d/([a-zA-Z0-9_-]+)/view[^"]*"[^>]*>(.*?)</a>',
            page_html,
            flags=re.DOTALL
        ):
            file_id = match.group(1).strip()
            file_name = html.unescape(re.sub(r"<[^>]+>", "", match.group(2))).strip()
            if file_id and file_name and file_id not in seen_ids:
                seen_ids.add(file_id)
                files.append({
                    "id": file_id,
                    "name": file_name,
                    "mimeType": ""
                })

    return files


def inspect_drive_folder(folder_spec):
    """
    Inspect a Google Drive folder specified in the sheet and return metadata:
      {
          "folder_id": "<FOLDER_ID>",
          "folder_url": "https://drive.google.com/drive/folders/<FOLDER_ID>",
          "images": [{"id": "...", "name": "1.jpg", "url": "https://lh3.googleusercontent.com/d/..."}, ...],
          "brochures": [{"id": "...", "name": "Brochure.pdf", "url": ".../view", "previewUrl": ".../preview"}, ...],
          "all_files": [{"id": "...", "name": "...", "url": ".../view", "previewUrl": ".../preview"}, ...],
          "count": 10,
          "first_url": "https://lh3.googleusercontent.com/d/..."
      }
    """
    folder_id = parse_drive_folder_id(folder_spec)
    if not folder_id:
        return None

    if folder_id in _DRIVE_FOLDER_CACHE:
        return _DRIVE_FOLDER_CACHE[folder_id]

    raw_files = _fetch_drive_folder_via_api(folder_id)
    if raw_files is None:
        raw_files = _fetch_drive_folder_via_embedded_view(folder_id)

    if raw_files is None:
        _DRIVE_FOLDER_CACHE[folder_id] = None
        return None

    images = []
    brochures = []
    all_files = []

    for item in raw_files:
        file_id = str(item.get("id", "")).strip()
        file_name = str(item.get("name", "")).strip()
        mime_type = str(item.get("mimeType", "")).lower()
        lower_name = file_name.lower()

        if not file_id or not file_name:
            continue

        if mime_type == "application/vnd.google-apps.folder":
            continue

        all_files.append({
            "id": file_id,
            "name": file_name,
            "url": drive_brochure_view_url(file_id),
            "previewUrl": drive_brochure_preview_url(file_id)
        })

        is_image = (
            lower_name.endswith(IMAGE_EXTENSIONS)
            or mime_type.startswith("image/")
        )
        is_brochure = (
            lower_name.endswith(BROCHURE_EXTENSIONS)
            or mime_type == "application/pdf"
            or mime_type == "application/vnd.google-apps.document"
        )

        if is_image:
            images.append({
                "id": file_id,
                "name": file_name,
                "url": drive_image_url(file_id)
            })
        elif is_brochure:
            brochures.append({
                "id": file_id,
                "name": file_name,
                "url": drive_brochure_view_url(file_id),
                "previewUrl": drive_brochure_preview_url(file_id)
            })

    images.sort(key=lambda x: _natural_sort_key(x["name"]))
    brochures.sort(key=lambda x: _natural_sort_key(x["name"]))
    all_files.sort(key=lambda x: _natural_sort_key(x["name"]))

    info = {
        "folder_id": folder_id,
        "folder_url": f"https://drive.google.com/drive/folders/{folder_id}",
        "images": images,
        "brochures": brochures,
        "all_files": all_files,
        "count": len(images),
        "first_url": images[0]["url"] if images else ""
    }
    _DRIVE_FOLDER_CACHE[folder_id] = info
    return info


def resolve_brochures_from_row(row):
    """
    Read ALL brochures from the Google Sheet row's Brochures column.
    Returns (brochures_list, brochure_folder_info):
      - If a Google Drive folder URL/ID is present, discovers ALL brochures/files inside it.
      - If explicit Drive file URLs or direct URLs are provided (JSON, pipe, or newline-separated),
        parses all of them into the list.
    """
    for b_col in BROCHURE_COLUMN_CANDIDATES:
        b_val = clean_text(row.get(b_col, ""))
        if not b_val:
            continue

        b_folder_id = parse_drive_folder_id(b_val)
        if b_folder_id:
            b_folder_info = inspect_drive_folder(b_val)
            if b_folder_info is not None:
                source_files = (
                    b_folder_info["brochures"]
                    if b_folder_info["brochures"]
                    else b_folder_info["all_files"]
                )
                brochures_list = [
                    {
                        "name": f["name"],
                        "url": f["url"],
                        "previewUrl": f["previewUrl"]
                    }
                    for f in source_files
                ]
                return brochures_list, {
                    "folder_id": b_folder_info["folder_id"],
                    "files": source_files
                }
            return [], None

        # Fallback: JSON array or pipe/newline-separated brochure links
        data = try_json(b_val)
        if isinstance(data, list):
            parsed_list = []
            for idx, item in enumerate(data, start=1):
                if isinstance(item, dict):
                    raw_u = clean_url(item.get("url", item.get("link", "")))
                    name = clean_text(item.get("name", item.get("title", f"Brochure {idx}")))
                elif isinstance(item, str):
                    raw_u = clean_url(item)
                    name = f"Brochure {idx}"
                else:
                    continue
                fid = extract_drive_file_id(raw_u)
                if fid:
                    parsed_list.append({
                        "name": name,
                        "url": drive_brochure_view_url(fid),
                        "previewUrl": drive_brochure_preview_url(fid)
                    })
                elif re.match(r"^https?://", raw_u, flags=re.IGNORECASE):
                    parsed_list.append({
                        "name": name,
                        "url": raw_u,
                        "previewUrl": raw_u
                    })
            return parsed_list, None

        parsed_list = []
        for idx, raw_line in enumerate(re.split(r"[|\n]+", b_val), start=1):
            line = clean_text(raw_line)
            if not line:
                continue
            fid = extract_drive_file_id(line)
            if fid:
                parsed_list.append({
                    "name": f"Brochure {idx}",
                    "url": drive_brochure_view_url(fid),
                    "previewUrl": drive_brochure_preview_url(fid)
                })
            elif re.match(r"^https?://", line, flags=re.IGNORECASE):
                parsed_list.append({
                    "name": f"Brochure {idx}",
                    "url": line,
                    "previewUrl": line
                })
        if parsed_list:
            return parsed_list, None

    return [], None


def build_js_gallery_loop_expression(folder_info, indent="        "):
    """
    Generate the inline JavaScript loop expression for the gallery field
    that dynamically builds all n Google Drive image objects at runtime
    from the file IDs discovered in the sheet's Drive folder.
    """
    images = folder_info["images"]
    if not images:
        return "[]"

    file_ids_json = json.dumps([img["id"] for img in images], ensure_ascii=False)
    return (
        "(() => {\n"
        f"{indent}    const baseUrl = \"https://lh3.googleusercontent.com/d/\";\n"
        f"{indent}    const fileIds = {file_ids_json};\n"
        f"{indent}    return fileIds.map(id => ({{ url: `${{baseUrl}}${{id}}`, title: \"\", category: \"\" }}));\n"
        f"{indent}}})()"
    )


def build_js_brochures_loop_expression(brochure_folder_info, indent="        "):
    """
    Generate the inline JavaScript loop expression for the brochures field
    that dynamically builds all brochure objects (name, url, previewUrl) at runtime
    from the files discovered in the sheet's Brochures Drive folder.
    """
    files = brochure_folder_info["files"]
    if not files:
        return "[]"

    entries_json = json.dumps(
        [{"id": f["id"], "name": f["name"]} for f in files],
        ensure_ascii=False
    )
    return (
        "(() => {\n"
        f"{indent}    const files = {entries_json};\n"
        f"{indent}    return files.map(f => ({{\n"
        f"{indent}        name: f.name,\n"
        f"{indent}        url: `https://drive.google.com/file/d/${{f.id}}/view`,\n"
        f"{indent}        previewUrl: `https://drive.google.com/file/d/${{f.id}}/preview`\n"
        f"{indent}    }}));\n"
        f"{indent}}})()"
    )


def _unique_gallery_items(items):
    """Remove duplicate URLs without changing their order."""
    unique = []
    seen = set()
    for item in items:
        if item["url"] not in seen:
            seen.add(item["url"])
            unique.append(item)
    return unique


def resolve_gallery_and_brochures_from_row(row):
    """
    Resolve all gallery images and all brochures from Google Drive locations in the row.
    Returns (gallery_items, gallery_count, image_folder_info, brochures_list, brochure_folder_info).
    """
    brochures_list, brochure_folder_info = resolve_brochures_from_row(row)

    for col in IMAGE_FOLDER_COLUMN_CANDIDATES:
        val = clean_text(row.get(col, ""))
        if val and parse_drive_folder_id(val):
            image_folder_info = inspect_drive_folder(val)
            if image_folder_info is not None:
                gallery_items = [
                    {
                        "url": img["url"],
                        "title": "",
                        "category": ""
                    }
                    for img in image_folder_info["images"]
                ]
                # If no separate Brochures folder was given, pick up any PDFs inside the image folder
                if not brochures_list and image_folder_info["brochures"]:
                    brochures_list = [
                        {
                            "name": f["name"],
                            "url": f["url"],
                            "previewUrl": f["previewUrl"]
                        }
                        for f in image_folder_info["brochures"]
                    ]
                    brochure_folder_info = {
                        "folder_id": image_folder_info["folder_id"],
                        "files": image_folder_info["brochures"]
                    }
                return (
                    gallery_items,
                    image_folder_info["count"],
                    image_folder_info,
                    brochures_list,
                    brochure_folder_info
                )

    gallery_val = clean_text(row.get("Gallery (JSON/Pipe)", ""))
    if not gallery_val:
        return [], 0, None, brochures_list, brochure_folder_info

    result = []
    data = try_json(gallery_val)
    if isinstance(data, list):
        for item in data:
            if isinstance(item, dict):
                url = normalize_image_url(item.get("url", item.get("image", "")))
                title = clean_text(item.get("title", item.get("caption", "")))
                category = clean_text(item.get("category", ""))
            elif isinstance(item, str):
                url, title, category = normalize_image_url(item), "", ""
            else:
                continue
            if url:
                result.append({"url": url, "title": title, "category": category})
        unique = _unique_gallery_items(result)
        return unique, len(unique), None, brochures_list, brochure_folder_info

    for raw_line in gallery_val.splitlines():
        line = raw_line.strip()
        if not line:
            continue

        if "|" in line:
            parts = [clean_text(part) for part in line.split("|")]
            url_index = next(
                (i for i, part in enumerate(parts) if normalize_image_url(part)),
                None
            )
            if url_index is not None:
                before = parts[:url_index]
                result.append({
                    "url": normalize_image_url(parts[url_index]),
                    "title": before[0] if before else "",
                    "category": before[1] if len(before) > 1 else ""
                })
                continue

        for found_url in re.findall(r"https?://[^\s,;|]+", line, flags=re.IGNORECASE):
            url = normalize_image_url(found_url.rstrip(".\"')]} "))
            if url:
                result.append({"url": url, "title": "", "category": ""})

    unique = _unique_gallery_items(result)
    return unique, len(unique), None, brochures_list, brochure_folder_info


# ============================================================
# 7. PRICING MATRIX PARSER
# ============================================================

def parse_pricing_matrix(value):
    result = []
    value = clean_text(value)

    if not value:
        return result

    data = try_json(value)

    if isinstance(data, list):
        for item in data:
            if not isinstance(item, dict):
                continue

            result.append({
                "typ": clean_text(item.get("typ", item.get("type", ""))),
                "carpet": clean_text(item.get("carpet", "")),
                "superBuilt": clean_text(item.get("superBuilt", "")),
                "floorBand": clean_text(item.get("floorBand", "")),
                "allInPrice": clean_text(
                    item.get("allInPrice", item.get("price", ""))
                )
            })

        return result

    tokens = [
        clean_text(part)
        for part in value.split("|")
        if clean_text(part)
    ]

    labels = {
        "carpet:": "carpet",
        "superbuilt:": "superBuilt",
        "floor:": "floorBand",
        "price:": "allInPrice",
        "dimension:": "carpet"
    }

    i = 0
    while i < len(tokens):
        item = {
            "typ": tokens[i],
            "carpet": "",
            "superBuilt": "",
            "floorBand": "",
            "allInPrice": ""
        }
        i += 1

        while i < len(tokens):
            token = tokens[i]
            lower_token = token.lower()

            matched_label = None
            for label, field in labels.items():
                if lower_token.startswith(label):
                    matched_label = (label, field)
                    break

            if not matched_label:
                break

            label, field = matched_label
            item[field] = token[len(label):].strip()
            i += 1

        result.append(item)

    return result


# ============================================================
# 8. CONNECTIVITY PARSER
# ============================================================

def parse_connectivity(value):
    result = []
    value = clean_text(value)

    if not value:
        return result

    data = try_json(value)

    if isinstance(data, list):
        for category_data in data:
            if not isinstance(category_data, dict):
                continue

            items = []
            for item in category_data.get("items", []):
                if not isinstance(item, dict):
                    continue

                items.append({
                    "name": clean_text(item.get("name", "")),
                    "dist": clean_text(
                        item.get("dist", item.get("distance", ""))
                    ),
                    "time": clean_text(item.get("time", ""))
                })

            result.append({
                "category": clean_text(
                    category_data.get("category", "")
                ),
                "icon": clean_text(
                    category_data.get("icon", "fa-briefcase")
                ),
                "items": items
            })

        return result

    tokens = [
        clean_text(part)
        for part in value.split("|")
    ]

    categories = {}

    for i in range(0, len(tokens) - 4, 5):
        category = tokens[i]
        name = tokens[i + 1]
        distance = tokens[i + 2]
        time = tokens[i + 3]
        icon = tokens[i + 4] or "fa-briefcase"

        if not category or not name:
            continue

        if category not in categories:
            categories[category] = {
                "category": category,
                "icon": icon,
                "items": []
            }

        categories[category]["items"].append({
            "name": name,
            "dist": distance,
            "time": time
        })

    result = list(categories.values())
    return result


# ============================================================
# 9. AMENITIES PARSER
# ============================================================

def parse_amenities(value):
    result = []
    value = clean_text(value)

    if not value:
        return result

    data = try_json(value)

    if isinstance(data, list):
        for item in data:
            if isinstance(item, dict):
                name = clean_text(item.get("name", ""))
                icon = clean_text(
                    item.get("icon", "fa-check")
                )
            else:
                name = clean_text(item)
                icon = "fa-check"

            if name:
                result.append({
                    "name": name,
                    "icon": icon
                })

        return result

    amenities = re.split(r"[|\n]+", value)

    for amenity in amenities:
        amenity = clean_text(amenity)
        if not amenity:
            continue

        match = re.match(
            r"^(.*?)\s*\(([^()]*)\)\s*$",
            amenity
        )

        if match:
            name = match.group(1).strip()
            icon = match.group(2).strip()
        else:
            name = amenity
            icon = "fa-check"

        if name:
            result.append({
                "name": name,
                "icon": icon or "fa-check"
            })

    return result


# ============================================================
# 10. GOOGLE MAPS URL FALLBACK
# ============================================================

def generate_google_maps_urls(
    latitude,
    longitude,
    location_name,
    title
):
    if latitude != 0 and longitude != 0:
        map_query = f"{latitude},{longitude}"

        embed_url = (
            "https://www.google.com/maps"
            f"?q={quote_plus(map_query)}"
            "&z=15&output=embed"
        )

        share_url = (
            "https://www.google.com/maps/search/"
            f"?api=1&query={latitude},{longitude}"
        )
    else:
        map_query = location_name or title
        encoded_query = quote_plus(map_query)

        embed_url = (
            "https://www.google.com/maps"
            f"?q={encoded_query}&z=15&output=embed"
        )

        share_url = (
            "https://www.google.com/maps/search/"
            f"?api=1&query={encoded_query}"
        )

    return embed_url, share_url


# ============================================================
# 11. READ GOOGLE SHEET
# ============================================================

def read_google_sheet(sheet_url):
    csv_url = get_csv_url(
        sheet_url,
        SHEET_NAME
    )

    print("\nConnecting to Google Sheets...")

    try:
        df = pd.read_csv(
            csv_url,
            dtype=str,
            keep_default_na=False
        )
    except Exception as error:
        raise RuntimeError(
            "Unable to read Google Sheets. "
            "Check that the spreadsheet is accessible "
            "and shared with Viewer permission."
        ) from error

    df.columns = [
        str(column).strip()
        for column in df.columns
    ]

    # Read the developer name directly from spreadsheet column AD.
    # Column AD is position 29 when counted from zero in pandas.
    if len(df.columns) <= DEVELOPER_COLUMN_INDEX:
        raise ValueError(
            "The Google Sheet has fewer than 30 columns; "
            "cannot read the Developer value from column AD."
        )

    df["Developer"] = (
        df.iloc[:, DEVELOPER_COLUMN_INDEX]
        .fillna("")
        .astype(str)
        .str.strip()
    )

    missing_columns = [
        column
        for column in REQUIRED_COLUMNS
        if column not in df.columns
    ]

    if missing_columns:
        raise ValueError(
            "The following required columns are missing:\n"
            + "\n".join(missing_columns)
        )

    # Add optional columns that are not present in the sheet. This prevents
    # missing optional fields from stopping the conversion.
    for column in OPTIONAL_COLUMNS:
        if column not in df.columns:
            df[column] = ""

    ordered_cols = REQUIRED_COLUMNS + [
        c for c in OPTIONAL_COLUMNS if c not in REQUIRED_COLUMNS
    ] + [
        c for c in df.columns
        if c not in REQUIRED_COLUMNS and c not in OPTIONAL_COLUMNS
    ]
    df = df[ordered_cols].copy()

    df = df[
        df["ID"].astype(str).str.strip().ne("")
        | df["Title"].astype(str).str.strip().ne("")
    ].copy()

    return df


# ============================================================
# 12. CONVERT EACH ROW INTO PROPERTY STRUCTURE
# ============================================================

def convert_row_to_property(row):
    property_id = to_int(
        row.get("ID", 0)
    )

    title = clean_text(
        row.get("Title", "")
    )

    location_name = clean_text(
        row.get("Location Name", "")
    )

    latitude = to_float(
        row.get("Latitude", 0)
    )

    longitude = to_float(
        row.get("Longitude", 0)
    )

    google_map_embed = clean_text(
        row.get("Google Map Embed", "")
    )

    google_map_url = clean_text(
        row.get("Google Map URL", "")
    )

    fallback_embed, fallback_url = generate_google_maps_urls(
        latitude,
        longitude,
        location_name,
        title
    )

    if not google_map_embed:
        google_map_embed = fallback_embed

    if not google_map_url:
        google_map_url = fallback_url

    (
        gallery_items,
        gallery_count,
        image_folder_info,
        brochures_list,
        brochure_folder_info
    ) = resolve_gallery_and_brochures_from_row(row)

    # Use the explicitly supplied hero image when available.
    # If it is blank, fall back to the first image in the gallery.
    explicit_hero_image = normalize_image_url(
        row.get("Hero Image URL", "")
    )
    hero_image = (
        explicit_hero_image
        if explicit_hero_image
        else gallery_items[0]["url"]
        if gallery_items
        else ""
    )

    primary_brochure_url = brochures_list[0]["url"] if brochures_list else ""

    prop = {
        "id": property_id,
        "title": title,
        "developer": clean_text(
            row.get("Developer", "")
        ),
        "subtitle": clean_text(
            row.get("Subtitle", "")
        ),
        "locationKey": clean_text(
            row.get("Location Key", "")
        ),
        "locationName": location_name,
        "bangaloreZone": clean_text(
            row.get("Bangalore Zone", "")
        ),
        "typeKey": normalize_type_key(
            row.get("Type Key", "")
        ),
        "typeLabel": clean_text(
            row.get("Type Label", "")
        ),
        "lat": latitude,
        "lng": longitude,
        "reraId": clean_text(
            row.get("RERA ID", "")
        ),
        "priceDisplay": clean_text(
            row.get("Price Display", "")
        ),
        "basePriceNum": to_float(
            row.get("Base Price (Cr)", 0)
        ),
        "statusTag": clean_text(
            row.get("Status Tag", "")
        ),
        "vastuRating": clean_text(
            row.get("Vastu Rating", "")
        ),
        "acres": clean_text(
            row.get("Acres", "")
        ),
        "towers": clean_text(
            row.get("Towers", "")
        ),
        "totalUnits": clean_text(
            row.get("Total Units", "")
        ),
        "possession": format_possession(
            row.get("Possession", "")
        ),
        "heroImage": hero_image,
        "brochureUrl": primary_brochure_url,
        "brochures": brochures_list,
        "videoEmbedUrl": clean_url(
            row.get("Video Embed URL", "")
        ),
        "description": clean_text(
            row.get("Description", "")
        ),
        "gallery": gallery_items,
        "floorPlans": [],
        "pricingMatrix": parse_pricing_matrix(
            row.get("Pricing Matrix (JSON/Pipe)", "")
        ),
        "connectivityCategories": parse_connectivity(
            row.get("Connectivity (JSON/Pipe)", "")
        ),
        "googleMapEmbed": google_map_embed,
        "googleMapUrl": google_map_url,
        "amenities": parse_amenities(
            row.get("Amenities (JSON/Pipe)", "")
        )
    }

    return prop, gallery_count, image_folder_info, len(brochures_list), brochure_folder_info


# ============================================================
# 13. SERIALIZE PROPERTY WITH INLINE GALLERY & BROCHURE LOOPS
# ============================================================

def serialize_property_to_js(prop, image_folder_info, brochure_folder_info):
    """
    Serialize a property dict to formatted JS object literal.
    Replaces gallery and/or brochures arrays with inline JS loops over all
    discovered Google Drive files when Drive folder links are provided.
    """
    if image_folder_info is None and brochure_folder_info is None:
        return json.dumps(prop, indent=4, ensure_ascii=False)

    gallery_placeholder = "__GALLERY_LOOP_PLACEHOLDER__"
    brochures_placeholder = "__BROCHURES_LOOP_PLACEHOLDER__"

    prop_copy = dict(prop)
    if image_folder_info is not None:
        prop_copy["gallery"] = gallery_placeholder
    if brochure_folder_info is not None:
        prop_copy["brochures"] = brochures_placeholder

    raw_js = json.dumps(prop_copy, indent=4, ensure_ascii=False)
    indented_js = "\n".join(
        ("    " + line if line.strip() else line)
        for line in raw_js.splitlines()
    )

    if image_folder_info is not None:
        gallery_loop = build_js_gallery_loop_expression(image_folder_info, indent="        ")
        indented_js = indented_js.replace(f'"{gallery_placeholder}"', gallery_loop, 1)

    if brochure_folder_info is not None:
        brochures_loop = build_js_brochures_loop_expression(brochure_folder_info, indent="        ")
        indented_js = indented_js.replace(f'"{brochures_placeholder}"', brochures_loop, 1)

    return indented_js


# ============================================================
# 14. CONVERT GOOGLE SHEET TO JAVASCRIPT
# ============================================================

def convert_google_sheet_to_js(
    sheet_url,
    output_file=OUTPUT_FILE
):
    df = read_google_sheet(sheet_url)

    print("\nProcessing property records...")

    records = []

    for _, row in df.iterrows():
        (
            prop,
            gallery_count,
            image_folder_info,
            brochure_count,
            brochure_folder_info
        ) = convert_row_to_property(row)
        records.append((
            prop,
            gallery_count,
            image_folder_info,
            brochure_count,
            brochure_folder_info
        ))

    properties_list = [r[0] for r in records]

    # ========================================================
    # VALIDATION
    # ========================================================

    print("\n========== VALIDATION REPORT ==========")
    print(f"Spreadsheet rows read: {len(df)}")
    print(f"Property objects created: {len(properties_list)}")

    if len(properties_list) != EXPECTED_ROWS:
        print(
            f"WARNING: Expected {EXPECTED_ROWS} properties, "
            f"but found {len(properties_list)}."
        )

    missing_titles = [
        p["id"]
        for p in properties_list
        if not p["title"]
    ]

    missing_ids = [
        p["title"]
        for p in properties_list
        if not p["id"]
    ]

    missing_zones = [
        p["title"]
        for p in properties_list
        if not p["bangaloreZone"]
    ]

    if missing_titles:
        print("Rows with missing titles:", missing_titles)

    if missing_ids:
        print("Properties with missing IDs:", missing_ids)

    if missing_zones:
        print("Properties with missing Bangalore Zone:", missing_zones)

    print("\nArray data summary:")

    for prop, gallery_count, image_folder_info, brochure_count, brochure_folder_info in records:
        img_mode = "Drive Loop" if image_folder_info is not None else "Static"
        bro_mode = "Drive Loop" if brochure_folder_info is not None else "Static"
        print(
            f"{prop['id']}. {prop['title']} | "
            f"Developer: {prop['developer'] or 'MISSING'} | "
            f"Zone: {prop['bangaloreZone']} | "
            f"Gallery ({img_mode}): {gallery_count} | "
            f"Brochures ({bro_mode}): {brochure_count} | "
            f"Pricing: {len(prop['pricingMatrix'])} | "
            f"Connectivity: {sum(len(c['items']) for c in prop['connectivityCategories'])} | "
            f"Amenities: {len(prop['amenities'])}"
        )

    # ========================================================
    # GENERATE JAVASCRIPT
    # ========================================================

    serialized_blocks = [
        serialize_property_to_js(prop, image_folder_info, brochure_folder_info)
        for prop, _, image_folder_info, _, brochure_folder_info in records
    ]

    js_content = (
        "const PROPERTIES = [\n"
        + ",\n".join(serialized_blocks)
        + "\n];"
    )

    with open(
        output_file,
        "w",
        encoding="utf-8"
    ) as file:
        file.write(js_content)

    # ========================================================
    # SUCCESS MESSAGE
    # ========================================================

    print("\n======================================")
    print("SUCCESS!")
    print("======================================")
    print(f"Total properties extracted: {len(properties_list)}")
    print(f"JavaScript file created: {output_file}")
    print("Output format: const PROPERTIES = [...] (Google Drive gallery & brochures)")
    print("======================================")


# ============================================================
# 15. RUN SCRIPT
# ============================================================

if __name__ == "__main__":
    convert_google_sheet_to_js(
        SHEET_URL,
        output_file=OUTPUT_FILE
    )
