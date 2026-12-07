
import os

# Main folder path
ROOT_FOLDER = r"C:\Users\harik\Documents\GitHub\Projects"

created_count = 0

for root, dirs, files in os.walk(ROOT_FOLDER):

    # Check for an images folder (case-insensitive)
    image_folders = [
        folder for folder in dirs
        if folder.lower() == "images"
    ]

    if image_folders:
        brochure_path = os.path.join(root, "brochure")

        if not os.path.exists(brochure_path):
            os.makedirs(brochure_path)
            created_count += 1
            print(f"Created: {brochure_path}")
        else:
            print(f"Already exists: {brochure_path}")

print(f"\nCompleted! {created_count} brochure folders created.")
