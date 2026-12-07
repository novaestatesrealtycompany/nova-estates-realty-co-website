
import os

# Main folder path
ROOT_FOLDER = r"C:\Users\harik\Documents\GitHub\Projects"

# Process each folder separately
for root, dirs, files in os.walk(ROOT_FOLDER):

    # Get all PNG files in the current folder
    png_files = [
        file for file in files
        if file.lower().endswith(".png")
    ]

    # Sort filenames for consistent numbering
    png_files.sort(key=str.lower)

    if not png_files:
        continue

    print(f"\nProcessing folder: {root}")
    print(f"PNG files found: {len(png_files)}")

    # Temporary renaming to prevent filename conflicts
    temp_files = []

    for index, filename in enumerate(png_files, start=1):
        old_path = os.path.join(root, filename)
        temp_path = os.path.join(root, f"temp_{index}.png")

        os.rename(old_path, temp_path)
        temp_files.append((temp_path, index))

    # Rename to numerical filenames
    for temp_path, index in temp_files:
        new_path = os.path.join(root, f"{index}.png")
        os.rename(temp_path, new_path)

        print(f"Renamed: {index}.png")

print("\nAll PNG files renamed successfully!")
