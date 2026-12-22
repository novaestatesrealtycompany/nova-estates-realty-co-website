
import json
import os
import sys
import requests

EXPECTED_TABS = {
    "Contacts",
    "Campaigns",
    "Email_Logs",
    "Suppression_List",
}


def main():
    url = os.environ.get("SHEETS_WEBAPP_URL")
    secret = os.environ.get("SHEETS_API_SECRET")

    if not url or not secret:
        print("ERROR: Required GitHub secrets are missing.")
        sys.exit(1)

    payload = {
        "token": secret,
        "action": "testConnection",
    }

    print("Nova Estates CRM Connection Test")
    print("---------------------------------")
    print("Connecting to Google Apps Script...")

    try:
        response = requests.post(
            url,
            json=payload,
            timeout=45,
            allow_redirects=True,
        )

        response.raise_for_status()

        try:
            result = response.json()
        except ValueError:
            print("ERROR: Apps Script did not return valid JSON.")
            sys.exit(1)

        if not result.get("success"):
            print("ERROR: Apps Script rejected the request.")
            print("Response:", result.get("error", "Unknown error"))
            sys.exit(1)

        print("\nSpreadsheet:", result.get("spreadsheet"))

        actual_tabs = set()

        for tab in result.get("tabs", []):
            name = tab.get("name")
            exists = tab.get("exists", False)
            rows = tab.get("rows", 0)

            if name:
                actual_tabs.add(name)

            status = "OK" if exists else "MISSING"
            print(f"{name}: {status} | Rows: {rows}")

        missing = EXPECTED_TABS - actual_tabs

        if missing:
            print("\nERROR: Missing tab results:", ", ".join(sorted(missing)))
            sys.exit(1)

        failed = [
            tab.get("name")
            for tab in result.get("tabs", [])
            if not tab.get("exists", False)
        ]

        if failed:
            print("\nERROR: One or more spreadsheet tabs are missing.")
            sys.exit(1)

        print("\nSUCCESS: All four CRM tabs are accessible.")
        print("Nova Estates Google Sheets connection is working.")

    except requests.RequestException as error:
        print("\nCONNECTION ERROR:", str(error))
        sys.exit(1)


if __name__ == "__main__":
    main()
