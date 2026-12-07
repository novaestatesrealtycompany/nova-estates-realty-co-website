
import os
import hashlib
import mimetypes
from pathlib import Path

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload


# =========================================================
# CONFIGURATION
# =========================================================

PROJECT_ROOT = Path(
    r"C:\Users\harik\Documents\GitHub\Projects"
)

CREDENTIALS_FILE = PROJECT_ROOT / "credentials.json"
TOKEN_FILE = PROJECT_ROOT / "token.json"

DRIVE_ROOT_FOLDER_NAME = "Nova Estates Projects"

CHUNK_SIZE = 8 * 1024 * 1024

SCOPES = [
    "https://drive.google.com/drive/home"
]

EXCLUDED_FOLDERS = {
    ".git",
    ".venv",
    "venv",
    "__pycache__",
    "node_modules"
}

# Avoid uploading authentication files and the uploader itself
EXCLUDED_FILES = {
    "credentials.json",
    "token.json",
    "upload_entire_projects_to_drive.py"
}


# =========================================================
# AUTHENTICATION
# =========================================================

def authenticate_google_drive():

    credentials = None

    if TOKEN_FILE.exists():
        credentials = Credentials.from_authorized_user_file(
            str(TOKEN_FILE), SCOPES
        )

    if not credentials or not credentials.valid:

        if credentials and credentials.expired and credentials.refresh_token:
            credentials.refresh(Request())

        else:

            if not CREDENTIALS_FILE.exists():
                raise FileNotFoundError(
                    "credentials.json not found."
                )

            flow = InstalledAppFlow.from_client_secrets_file(
                str(CREDENTIALS_FILE), SCOPES
            )

            credentials = flow.run_local_server(
                port=0,
                access_type="offline",
                prompt="consent"
            )

        with open(TOKEN_FILE, "w", encoding="utf-8") as token:
            token.write(credentials.to_json())

    return build(
        "drive",
        "v3",
        credentials=credentials
    )


# =========================================================
# DRIVE FOLDER MANAGEMENT
# =========================================================

children_cache = {}


def list_drive_children(service, parent_id):

    if parent_id in children_cache:
        return children_cache[parent_id]

    results = []
    page_token = None

    while True:

        response = service.files().list(
            q=f"'{parent_id}' in parents and trashed=false",
            spaces="drive",
            pageSize=1000,
            pageToken=page_token,
            fields="nextPageToken,files(id,name,mimeType,size,md5Checksum)"
        ).execute()

        results.extend(response.get("files", []))

        page_token = response.get("nextPageToken")

        if not page_token:
            break

    children_cache[parent_id] = results

    return results


def get_or_create_folder(service, folder_name, parent_id):

    children = list_drive_children(service, parent_id)

    for item in children:

        if (
            item["name"] == folder_name
            and item["mimeType"] == "application/vnd.google-apps.folder"
        ):
            return item["id"]

    metadata = {
        "name": folder_name,
        "mimeType": "application/vnd.google-apps.folder",
        "parents": [parent_id]
    }

    folder = service.files().create(
        body=metadata,
        fields="id,name"
    ).execute()

    children_cache.setdefault(parent_id, []).append(folder)

    print(f"[FOLDER CREATED] {folder_name}")

    return folder["id"]


# =========================================================
# FILE HASHING
# =========================================================

def calculate_md5(file_path):

    md5 = hashlib.md5()

    with open(file_path, "rb") as file:

        for chunk in iter(
            lambda: file.read(8 * 1024 * 1024),
            b""
        ):
            md5.update(chunk)

    return md5.hexdigest()


# =========================================================
# FIND EXISTING DRIVE FILE
# =========================================================

def find_existing_file(service, file_name, parent_id):

    children = list_drive_children(service, parent_id)

    for item in children:

        if (
            item["name"] == file_name
            and item["mimeType"] != "application/vnd.google-apps.folder"
        ):
            return item

    return None


# =========================================================
# UPLOAD FILE
# =========================================================

def upload_file(service, local_file, parent_id):

    file_name = local_file.name

    local_size = local_file.stat().st_size

    existing = find_existing_file(
        service,
        file_name,
        parent_id
    )

    local_md5 = calculate_md5(local_file)

    if existing:

        drive_md5 = existing.get("md5Checksum")
        drive_size = int(existing.get("size", 0))

        if (
            drive_md5 == local_md5
            and drive_size == local_size
        ):

            print(f"[SKIPPED] {local_file}")
            return "skipped"

    mime_type, _ = mimetypes.guess_type(
        str(local_file)
    )

    if not mime_type:
        mime_type = "application/octet-stream"

    media = MediaFileUpload(
        str(local_file),
        mimetype=mime_type,
        chunksize=CHUNK_SIZE,
        resumable=True
    )

    if existing:

        request = service.files().update(
            fileId=existing["id"],
            media_body=media,
            fields="id,name,size,md5Checksum"
        )

        action = "UPDATED"

    else:

        metadata = {
            "name": file_name,
            "parents": [parent_id]
        }

        request = service.files().create(
            body=metadata,
            media_body=media,
            fields="id,name,size,md5Checksum"
        )

        action = "UPLOADED"

    response = None

    while response is None:

        status, response = request.next_chunk()

        if status:

            print(
                f"\r{file_name}: "
                f"{int(status.progress() * 100)}%",
                end="",
                flush=True
            )

    print(
        f"\n[{action}] {file_name} "
        f"({local_size / (1024 * 1024):.2f} MB)"
    )

    children_cache.pop(parent_id, None)

    return "uploaded"


# =========================================================
# UPLOAD ENTIRE DIRECTORY
# =========================================================

def upload_directory(
    service,
    local_directory,
    drive_parent_id,
    stats
):

    # Ensure this local folder exists in Drive
    current_drive_id = get_or_create_folder(
        service,
        local_directory.name,
        drive_parent_id
    )

    try:
        entries = sorted(
            local_directory.iterdir(),
            key=lambda item: (not item.is_dir(), item.name.lower())
        )

    except PermissionError:
        print(f"[ACCESS DENIED] {local_directory}")
        stats["errors"] += 1
        return

    for entry in entries:

        if entry.is_dir():

            if entry.name.lower() in EXCLUDED_FOLDERS:
                continue

            stats["folders"] += 1

            upload_directory(
                service,
                entry,
                current_drive_id,
                stats
            )

        elif entry.is_file():

            if entry.name.lower() in {
                name.lower() for name in EXCLUDED_FILES
            }:
                continue

            try:

                result = upload_file(
                    service,
                    entry,
                    current_drive_id
                )

                if result == "skipped":
                    stats["skipped"] += 1

                else:
                    stats["uploaded"] += 1
                    stats["bytes"] += entry.stat().st_size

            except Exception as error:

                stats["errors"] += 1

                print(
                    f"\n[ERROR] {entry}: {error}"
                )


# =========================================================
# MAIN
# =========================================================

def main():

    if not PROJECT_ROOT.exists():
        raise FileNotFoundError(
            f"Project directory not found: {PROJECT_ROOT}"
        )

    print("Connecting to Google Drive...")

    service = authenticate_google_drive()

    print("Authentication successful.")

    # Create/reuse the destination folder
    drive_root_id = get_or_create_folder(
        service,
        DRIVE_ROOT_FOLDER_NAME,
        "root"
    )

    stats = {
        "folders": 0,
        "uploaded": 0,
        "skipped": 0,
        "errors": 0,
        "bytes": 0
    }

    print("\nStarting complete project upload...\n")

    entries = sorted(
        PROJECT_ROOT.iterdir(),
        key=lambda item: item.name.lower()
    )

    for entry in entries:

        if entry.name.lower() in EXCLUDED_FOLDERS:
            continue

        if entry.name.lower() in {
            name.lower() for name in EXCLUDED_FILES
        }:
            continue

        if entry.is_dir():

            stats["folders"] += 1

            upload_directory(
                service,
                entry,
                drive_root_id,
                stats
            )

        elif entry.is_file():

            try:

                result = upload_file(
                    service,
                    entry,
                    drive_root_id
                )

                if result == "skipped":
                    stats["skipped"] += 1

                else:
                    stats["uploaded"] += 1
                    stats["bytes"] += entry.stat().st_size

            except Exception as error:

                stats["errors"] += 1

                print(f"\n[ERROR] {entry}: {error}")

    print("\n" + "=" * 60)
    print("UPLOAD SUMMARY")
    print("=" * 60)

    print(f"Folders processed: {stats['folders']}")
    print(f"Files uploaded/updated: {stats['uploaded']}")
    print(f"Unchanged files skipped: {stats['skipped']}")
    print(f"Errors: {stats['errors']}")

    print(
        "Uploaded data: "
        f"{stats['bytes'] / (1024 ** 3):.2f} GB"
    )

    print("\nUpload process finished.")


if __name__ == "__main__":

    try:
        main()

    except KeyboardInterrupt:
        print("\nUpload interrupted.")

    except Exception as error:
        print(f"\nFATAL ERROR: {error}")
        raise
