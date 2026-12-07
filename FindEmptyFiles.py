
import os

base_path = r"C:\Users\harik\Documents\GitHub\Projects\Assetz"
brochure_path = os.path.join(base_path, "brochure")

empty_folders = []

if not os.path.isdir(brochure_path):
    print("ERROR: Brochure folder not found!")
else:

    for root, dirs, files in os.walk(brochure_path):

        # Check whether this folder contains any files
        if not files and root != brochure_path:
            empty_folders.append(root)

    print("\nFOLDERS WITHOUT FILES")
    print("=" * 80)

    if empty_folders:
        for i, folder in enumerate(empty_folders, 1):
            print(f"\n{i}. Folder Name: {os.path.basename(folder)}")
            print(f"   Full Path: {folder}")
    else:
        print("All subfolders contain at least one file.")

    print("\n" + "=" * 80)
    print(f"Total folders without files: {len(empty_folders)}")

    output_file = os.path.join(base_path, "folders_without_files.txt")

    with open(output_file, "w", encoding="utf-8") as f:
        for folder in empty_folders:
            f.write(f"{os.path.basename(folder)} | {folder}\n")

    print(f"\nReport saved at: {output_file}")
