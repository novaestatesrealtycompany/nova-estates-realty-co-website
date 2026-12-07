
def generate_image_urls(base_url, image_count, extension="png"):
    """
    Generates GitHub Raw image URLs automatically.
    """
    image_urls = []

    for i in range(1, image_count + 1):
        url = f"{base_url}/{i}.{extension}"
        image_urls.append(url)

    return image_urls


# Project image folder URL
base_url = "https://raw.githubusercontent.com/novaestatesrealtycompany/Projects/main/Prestige/Prestige-Raintree-Park/Images"

# Number of images
image_count = 9

# Generate URLs
images = generate_image_urls(base_url, image_count)

# Display results
for image in images:
    print(image)
