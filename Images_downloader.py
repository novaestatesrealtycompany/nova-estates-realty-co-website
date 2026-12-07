
import asyncio
import os
import csv
import re
import hashlib
from urllib.parse import urlparse, unquote
from playwright.async_api import async_playwright

URL = (
    "https://www.prestigeconstructions.com/"
    "ads/bangalore/prestige-southern-star"
)

BASE_DIR = r"C:\Users\harik\Documents\GitHub\Projects\Prestige\Prestige Southern Star\Images"
IMAGE_DIR = os.path.join(BASE_DIR, "images")

os.makedirs(IMAGE_DIR, exist_ok=True)


def clean_filename(value):
    value = re.sub(r'[<>:"/\\|?*]', "_", value)
    return value[:100]


async def scroll_entire_page(page):
    previous_height = 0

    for _ in range(40):
        height = await page.evaluate(
            "() => document.body.scrollHeight"
        )

        await page.evaluate(
            "() => window.scrollTo(0, document.body.scrollHeight)"
        )

        await page.wait_for_timeout(1200)

        if height == previous_height:
            break

        previous_height = height

    await page.evaluate("() => window.scrollTo(0, 0)")
    await page.wait_for_timeout(2000)


async def extract_image_urls(page):

    images = await page.evaluate("""
    () => {
        const urls = new Set();

        function add(url) {
            if (!url) return;

            url = url.trim();

            if (
                url &&
                !url.startsWith('data:') &&
                !url.startsWith('blob:')
            ) {
                try {
                    urls.add(new URL(url, document.baseURI).href);
                } catch(e) {}
            }
        }

        document.querySelectorAll('img').forEach(img => {
            add(img.src);
            add(img.currentSrc);
            add(img.getAttribute('data-src'));
            add(img.getAttribute('data-lazy-src'));
            add(img.getAttribute('data-original'));
            add(img.getAttribute('data-original-src'));

            const srcset =
                img.getAttribute('srcset') ||
                img.getAttribute('data-srcset');

            if (srcset) {
                srcset.split(',').forEach(item => {
                    add(item.trim().split(/\\s+/)[0]);
                });
            }
        });

        document.querySelectorAll('picture source').forEach(source => {
            add(source.src);
            add(source.getAttribute('srcset'));

            const srcset = source.getAttribute('srcset');

            if (srcset) {
                srcset.split(',').forEach(item => {
                    add(item.trim().split(/\\s+/)[0]);
                });
            }
        });

        document.querySelectorAll('*').forEach(el => {
            const bg = getComputedStyle(el).backgroundImage;

            if (bg && bg !== 'none') {
                const matches = bg.matchAll(
                    /url\\(["']?(.*?)["']?\\)/g
                );

                for (const match of matches) {
                    add(match[1]);
                }
            }
        });

        return [...urls];
    }
    """)

    return images


async def main():

    async with async_playwright() as p:

        browser = await p.chromium.launch(
            headless=False,
            args=["--start-maximized"]
        )

        context = await browser.new_context(
            viewport={"width": 1920, "height": 1080}
        )

        page = await context.new_page()

        print("Opening Prestige Southern Star website...")

        try:
            await page.goto(
                URL,
                wait_until="domcontentloaded",
                timeout=90000
            )
        except Exception as e:
            print("Page loading warning:", e)

        print("\nIf required, complete any consent or verification")
        print("in the Chrome window.")
        input("Press ENTER after the website has loaded...")

        await page.wait_for_timeout(5000)

        print("Scrolling through the complete page...")

        await scroll_entire_page(page)

        print("Extracting image URLs...")

        image_urls = await extract_image_urls(page)

        print(f"Found {len(image_urls)} unique image URLs.")

        csv_path = os.path.join(
            BASE_DIR,
            "image_manifest.csv"
        )

        successful = 0

        with open(
            csv_path,
            "w",
            newline="",
            encoding="utf-8-sig"
        ) as csvfile:

            writer = csv.writer(csvfile)

            writer.writerow([
                "Image Number",
                "Image URL",
                "Filename",
                "Download Status"
            ])

            for index, image_url in enumerate(image_urls, 1):

                parsed = urlparse(image_url)

                filename = unquote(
                    os.path.basename(parsed.path)
                )

                if not filename or "." not in filename:
                    filename = f"image_{index}.jpg"

                filename = clean_filename(filename)

                # Avoid duplicate filenames
                if os.path.exists(
                    os.path.join(IMAGE_DIR, filename)
                ):
                    filename = (
                        f"{index}_"
                        f"{hashlib.md5(image_url.encode()).hexdigest()[:8]}_"
                        f"{filename}"
                    )

                filepath = os.path.join(
                    IMAGE_DIR,
                    filename
                )

                try:
                    response = await context.request.get(
                        image_url,
                        timeout=30000
                    )

                    if response.ok:

                        content_type = response.headers.get(
                            "content-type", ""
                        )

                        if "image" in content_type.lower():

                            body = await response.body()

                            with open(filepath, "wb") as f:
                                f.write(body)

                            status = "Downloaded"
                            successful += 1

                            print(
                                f"[{index}] Downloaded: {filename}"
                            )

                        else:
                            status = "Not an image"

                    else:
                        status = f"HTTP {response.status}"

                except Exception as e:
                    status = f"Failed: {str(e)[:150]}"

                writer.writerow([
                    index,
                    image_url,
                    filename,
                    status
                ])

        print("\nEXTRACTION COMPLETED")
        print("--------------------")
        print("Images detected:", len(image_urls))
        print("Images downloaded:", successful)
        print("Image directory:", IMAGE_DIR)
        print("CSV manifest:", csv_path)

        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())
