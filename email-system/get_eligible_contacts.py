
import os
import sys
import requests

REQUIRED_FIELDS = [
    "Contact_ID",
    "First_Name",
    "Last_Name",
    "Email",
    "Consent_Status",
    "Contact_Status",
]

def main():
    url = os.environ.get("SHEETS_WEBAPP_URL")
    secret = os.environ.get("SHEETS_API_SECRET")

    if not url or not secret:
        print("ERROR: Missing GitHub repository secrets.")
        sys.exit(1)

    print("Nova Estates - Eligible Contact Retrieval")
    print("------------------------------------------")

    payload = {
        "token": secret,
        "action": "getEligibleContacts",
    }

    try:
        response = requests.post(
            url,
            json=payload,
            timeout=60,
            allow_redirects=True,
        )
        response.raise_for_status()
        result = response.json()

    except (requests.RequestException, ValueError) as error:
        print("ERROR: Could not retrieve contacts:", str(error))
        sys.exit(1)

    if not result.get("success"):
        print("ERROR: Apps Script returned an unsuccessful response.")
        print("Reason:", result.get("error", "Unknown error"))
        sys.exit(1)

    contacts = result.get("contacts")

    if not isinstance(contacts, list):
        print("ERROR: Contacts response is not a valid list.")
        sys.exit(1)

    valid = []
    invalid = 0
    seen_emails = set()

    for contact in contacts:
        missing = [
            field for field in REQUIRED_FIELDS
            if field not in contact or contact[field] is None
        ]

        email = str(contact.get("Email", "")).strip().lower()

        if (
            missing
            or not email
            or "@" not in email
            or "." not in email.split("@")[-1]
            or email in seen_emails
        ):
            invalid += 1
            continue

        seen_emails.add(email)
        valid.append(contact)

    print("\nRetrieval completed.")
    print("Contacts returned by CRM:", len(contacts))
    print("Valid unique contacts:", len(valid))
    print("Invalid or duplicate records:", invalid)

    print("\nEligibility checks:")
    print("Consent filter: Opted_In")
    print("Contact status: Active")
    print("Suppression list: Excluded by Apps Script")

    print("\nNo emails have been sent.")
    print("No contact information has been printed to the logs.")

    if invalid:
        print("\nWARNING: Review invalid or duplicate records in your CRM.")

    print("\nSUCCESS: Contact retrieval completed.")


if __name__ == "__main__":
    main()
