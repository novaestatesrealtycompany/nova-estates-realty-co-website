from pathlib import Path
import sys


def rename_pdfs_in_subfolders(root_dir: str, dry_run: bool = False) -> None:
    root = Path(root_dir).expanduser().resolve()

    if not root.is_dir():
        print(f"Error: '{root}' is not a valid directory.")
        sys.exit(1)

    # Walk through all subdirectories (excluding the root directory itself)
    subdirs = [p for p in root.rglob("*") if p.is_dir()]
    if not subdirs:
        print(f"No subfolders found inside '{root}'.")
        return

    matched_any = False

    for subdir in sorted(subdirs):
        pdfs = sorted(
            [
                f
                for f in subdir.iterdir()
                if f.is_file() and f.suffix.lower() == ".pdf"
            ],
            key=lambda p: p.name.lower(),
        )

        if not pdfs:
            continue

        matched_any = True
        print(f"\nFolder: {subdir}")

        for idx, pdf_path in enumerate(pdfs, start=1):
            new_name = "1.pdf" if idx == 1 else f"1_{idx}.pdf"
            target_path = subdir / new_name

            if pdf_path == target_path:
                print(f"  [SKIP] Already named '{new_name}'")
                continue

            while target_path.exists() and target_path != pdf_path:
                idx += 1
                target_path = subdir / f"1_{idx}.pdf"

            if dry_run:
                print(f"  [DRY RUN] {pdf_path.name} -> {target_path.name}")
            else:
                pdf_path.rename(target_path)
                print(f"  [RENAMED] {pdf_path.name} -> {target_path.name}")

    if not matched_any:
        print(f"No .pdf files found inside any subfolder of '{root}'.")


if __name__ == "__main__":
    # Paste your real folder path here, e.g. r"C:\Users\Name\Documents\PDFs" or "~/Documents/PDFs"
    TARGET_FOLDER = "C:/Users/harik/Documents/GitHub/Projects"

    # Set to True only to preview without renaming
    rename_pdfs_in_subfolders(TARGET_FOLDER, dry_run=False)