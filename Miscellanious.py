
import os
import re

# ==========================================
# 1. SPECIFY YOUR MAIN FOLDER LOCATION
# ==========================================

BASE_PATH = r"C:\Users\harik\Documents\GitHub\Projects"


# ==========================================
# 2. PROJECT LIST
# ==========================================

projects = {
    "Prestige": [
        "Prestige Crystal Lawns",
        "Prestige Pine Forest",
        "Prestige Raintree Park",
        "Prestige Southern Star",
    ],

    "SOBHA": [
        "SOBHA OneWorld",
        "SOBHA Altair",
        "SOBHA Townpark",
        "SOBHA Neopolis",
        "SOBHA Magnus",
        "SOBHA Infinia",
        "SOBHA Ayana",
        "SOBHA Insignia",
    ],

    "Assetz": [
        "Assetz Codename Sublime",
        "Assetz Niwa & Neo",
        "Assetz Mizu & Ki",
        "Assetz Miru & Miyo",
        "Assetz Muse & Maison",
        "Assetz Mizumi Reserve",
        "Assetz Melodies of Life (Apartments)",
        "Assetz Meru & Meadow",
        "Assetz Trees & Tandem",
        "Assetz Ren & Rei",
        "Assetz 22 & Crest",
        "Assetz Melodies of Life (Plotted Development)",
        "Assetz Sora & Saki",
        "Assetz 66 & Shibui",
        "Assetz Promise of Spring",
        "Assetz Canvas & Cove",
        "Assetz Soho & Sky",
        "Assetz 18 & Oak",
    ],

    "Purva": [
        "Purva Blubelle",
        "Purva Park Hill",
        "Purva Meraki",
        "Purva Atmosphere",
        "Purva Zenium",
        "Purva Orient Grand",
        "Purva Silversky",
    ],

    "Brigade": [
        "Azalea at Brigade Meadows",
        "Brigade Belvedere",
        "Laurel & Maple at Brigade Orchards",
        "Brigade Insignia",
        "Brigade Lakecrest",
    ],

    "Sattva": [
        "Sattva Aeropolis II",
        "Sattva Vasanta Skye",
        "Sattva Lumina",
        "Sattva Songbird",
        "Sattva Vasanta Cove",
        "Sattva Park Cubix II",
        "Sattva Simplicity",
        "Sattva Forest Ridge",
        "Sattva Ashraya",
        "Sattva Songbird Phase II",
        "Sattva City",
        "Sattva Bliss",
        "Sattva Aangane",
        "Sattva Aaranya",
        "Sattva Aqua Vista",
        "Sattva Springs",
        "Sattva La Vita",
        "Sattva Ekatra",
        "Sattva Bhumi",
    ],

    "Nikoo Homes": [
        "Nikoo Homes 9",
        "Nikoo Homes 8",
        "Nikoo Homes 7 (Bhartiya Garden Estate)",
        "Nikoo Homes V (Phase 2)",
    ],

    "DS MAX": [
        "DS MAX SkySampurn",
        "DS MAX Sky Sukhino",
        "DS MAX Sky Sampadha",
        "DS MAX Spoorthi Nest",
        "DS Max Sky Shlokam",
        "DS Max Sky Stanza",
        "DS Max Swastika",
        "DS Max Sky Fields",
        "DS Max Sky Sisira",
        "DS Max Sky Blossom",
        "DS Max Sky Sanman",
        "DS Max Sista Grand",
        "DS Max Sahara Grand",
        "DS Max Sky Samurai",
        "DS Max Sky Sanjeevini",
        "DS Max Sukruth",
    ]
}


# ==========================================
# 3. CREATE FOLDERS
# ==========================================

def create_project_folders():

    total_projects = 0

    for developer, project_list in projects.items():

        developer_path = os.path.join(
            BASE_PATH, developer
        )

        os.makedirs(developer_path, exist_ok=True)

        for project in project_list:

            project_path = os.path.join(
                developer_path, project
            )

            images_path = os.path.join(
                project_path, "Images"
            )

            # Create project folder
            os.makedirs(project_path, exist_ok=True)

            # Create Images folder
            os.makedirs(images_path, exist_ok=True)

            total_projects += 1

            print(f"Created: {images_path}")

    print("\n================================")
    print("FOLDER CREATION COMPLETED")
    print("================================")
    print(f"Total developers: {len(projects)}")
    print(f"Total projects: {total_projects}")
    print(f"Main directory: {BASE_PATH}")


# ==========================================
# 4. RUN SCRIPT
# ==========================================

if __name__ == "__main__":

    if not os.path.exists(BASE_PATH):
        os.makedirs(BASE_PATH, exist_ok=True)

    create_project_folders()
