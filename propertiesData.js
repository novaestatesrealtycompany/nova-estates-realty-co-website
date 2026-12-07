const PROPERTIES = [
    {
        "id": 1,
        "title": "Prestige Crystal Lawns",
        "subtitle": "Luxury Plotted Development on IVC Road",
        "locationKey": "ivc-road-devanahalli-bangalore",
        "locationName": "IVC Road, Devanahalli, North Bangalore",
        "bangaloreZone": "bangalore-north",
        "typeKey": "plot",
        "typeLabel": "Residential Plots",
        "lat": 13.2642,
        "lng": 77.6761,
        "reraId": "PRM/KA/RERA/1250/303/PR/300925/008132",
        "priceDisplay": "₹ 2.25 Cr*",
        "basePriceNum": 2.25,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Layout",
        "acres": "24.3 Acres",
        "towers": "N/A (Plotted Development)",
        "totalUnits": "235 Units",
        "possession": "March 2027",
        "heroImage": "https://raw.githubusercontent.com/novaestatesrealtycompany/Projects/main/Prestige/Prestige-Crystal-Lawns/Images/1.png",
        "brochureUrl": "https://drive.google.com/file/d/1grtRnU8cYx8KK9YWsw6F_VEVHKP315YE/view",
        "brochures": (() => {
            const files = [{"id": "1grtRnU8cYx8KK9YWsw6F_VEVHKP315YE", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "https://www.youtube.com/embed/61GGYh5uzOg",
        "description": "Prestige Crystal Lawns is an elite, gated plotted development by the Prestige Group situated on IVC Road, North Bangalore. Spanning across 24.3 acres, it offers custom-sized luxury plots ranging from 2,400 sq. ft. to 4,000 sq. ft. Designed for modern community living, the township blends open green spaces, grand landscapes, and top-tier lifestyle amenities with close proximity to Kempegowda International Airport.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1o1oArGJwd5x1WmLd7dHyiUbXqk9Kwelv", "109t-oBNKhE1idQgx2RzyfUbRtshHgzdK", "1CfNklIVUaCNZeRrWA7UfsQiYGoDdk1mF", "1ejVhQjEzfnY6IpKkRdW0d3KxGqRzbSwH", "1jnHUeKAs2Pdz1zumpIsK18Fkffqc4IHf", "1csb7SSEvkBpxNvsdbNFQfgHP98mXX7Fh", "1gK3BJE5yafi503G-ow3Ql48JUqDKPrUz", "1R2RYyGGuQkDx0UPj13OhMRHxOHM-ekig", "1juWYg2X6tHiX3o3V-ATf3N_-jYRV_3bd", "18ozrRgjqiWSCjaRC3frFG0ZcQ6YuJTQA"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2,400 Sq.Ft. Plot",
                "carpet": "30x80 / 40x60",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "₹ 2,25,00,000"
            },
            {
                "typ": "3,600 Sq.Ft. Plot",
                "carpet": "45x80",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "₹ 3,10,00,000"
            },
            {
                "typ": "4,000 Sq.Ft. Plot",
                "carpet": "50x80",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "₹ 3,75,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transportation & Transit",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "12.0 km",
                        "time": "20 mins"
                    }
                ]
            },
            {
                "category": "Key Landmarks",
                "icon": "fa-map-marker-alt",
                "items": [
                    {
                        "name": "Devanahalli Town",
                        "dist": "8.0 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Upcoming Airport Metro Station (Phase 2B)",
                        "dist": "7.0 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "City Hubs",
                "icon": "fa-city",
                "items": [
                    {
                        "name": "Yelahanka",
                        "dist": "18.0 km",
                        "time": "30 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.264200,77.676100&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.264200,77.676100",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "State-of-the-art Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multipurpose Sports Court",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "Open-Air Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Yoga & Meditation Lawn",
                "icon": "fa-om"
            },
            {
                "name": "Jogging & Walking Park",
                "icon": "fa-running"
            },
            {
                "name": "Children's Play Area",
                "icon": "fa-child"
            },
            {
                "name": "Landscaped Water Fountains",
                "icon": "fa-water"
            },
            {
                "name": "Senior Citizen Alcove",
                "icon": "fa-user-friends"
            },
            {
                "name": "Reflexology Pathway",
                "icon": "fa-shoe-prints"
            },
            {
                "name": "24/7 Gated Security & CCTV",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 2,
        "title": "Prestige Pine Forest",
        "subtitle": "Ultra-Luxury 3 & 4 BHK Apartments on ECC Road",
        "locationKey": "ecc-road-whitefield-bangalore",
        "locationName": "ECC Road, Pattandur Agrahara, Whitefield, East Bangalore",
        "bangaloreZone": "bangalore-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9755,
        "lng": 77.7425,
        "reraId": "PRM/KA/RERA/1251/446/PR/190924/007048",
        "priceDisplay": "₹3.52 Cr*",
        "basePriceNum": 3.52,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "8.34 Acres",
        "towers": "4 Towers (2B + G + 14/15 Floors)",
        "totalUnits": "316 Units",
        "possession": "December 2028",
        "heroImage": "https://raw.githubusercontent.com/novaestatesrealtycompany/Projects/main/Prestige/Prestige-Pine-Forest/Images/1.png",
        "brochureUrl": "https://drive.google.com/file/d/1aFFlA6hpuHDX2rDi7pp1W2QBcyntH6AO/view",
        "brochures": (() => {
            const files = [{"id": "1aFFlA6hpuHDX2rDi7pp1W2QBcyntH6AO", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "https://www.youtube.com/embed/61GGYh5uzOg",
        "description": "Prestige Pine Forest is an exclusive, ultra-low-density residential enclave by Prestige Group situated on ECC Road, Whitefield. Spanning 8.34 acres with over 83% open greens, the project features 316 premium apartments across 4 high-rise towers. Offering 3 BHK & 4 BHK residences with dedicated home offices, studio annex options, and maid's quarters, it provides high-end living in close proximity to major Whitefield tech parks and metro stations.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1IIKJnLoKUuKRZjktlAQJuguf6F2aTM_a", "1BLzSr6iDKvFCBH-ezQtJsFjLk_HwKl5t", "1ZGvL_w5PSiZvy32w1HfJsqLLwIzIB-HP", "1RH3vmHlvds6s0xqzhpSbL3vs1iFLDA4q", "1cYCndUFR2Z86ucTuq-OjotPe5dRf8swe", "1fkYS0v-QLCy20PV1XSA-ELehKYVF3y1z", "1shevqKLGcojtqIOnJrScMMCWvneSaikb", "1_QPOnw51q_3w1nlUEIwRrajr7Wz_Q9bv", "1uwYS0doZL97KFC1QK2Br3qFcgU140gFf", "1crzn7qbcymFNU5aN0nfLAoBmwU-D8Vnc", "1ZSfAn7lNdZtypQVMBz9czfIegAZ5eQbO", "1PHtQ6j6tdbLbGV4fj_U8354h_H3dM_-4", "14jKnRfH_rrxu6Noh5geBbtIJ-Ty5_CyJ", "1g4RAtqjV-3ETyEXb_jnA_Lsfjz8-XxnZ", "1-9Yq0WogeCtircZ3-qqXEjnr1MbdqWYK", "13LwYtPmr1hDFPpdWPOJoS7JOWzQlQjhb", "1Ou5FHzASQN4QoDl9er_6-EwhTsuH2OoE", "1yNRRy_VZDBwfZbn4XmImuwF-YPoiFYXY", "1AKY3SZ-HyViKNwjOUtpWvYscj6NsbZmx", "1q3oCjNFv1odcLSmmNqt7zevH_Deymlqt", "1IC_l1Y3h0DmU5odNBv9p-4XenwrvRAiE", "1ITKBqcYGAhESzprzGvOga9HzTiyfMsUh", "1STkyz-USgwT0mhLY0Vx_xRh99Uj1kcgn", "1yhqar_Fq21_HWt1O-GRcu6JEzzqAIb9J", "1QwIwd9PzH1BZN3WpO8xIGwATnRubRRRf", "1m4wkT6-p9kIKBmol5M6W1p1_ba4H5rmz", "1NKJPGw7PKjB4WUwRHvXyVqQ0iKAalh-_", "1lonKdOKiPjCayhxZgFfNNRlnwsDAQnRJ", "125aIkUrqmofvAiqB4p7FpTs3s73HBZnr", "1Zx7ILwAmY3A7hHPXCUYOHBBwVuMjbRWA", "1GhphAKToFza3x1FyqEc8WgnRz85kyMlv", "14OaAR-qQegGl28o5Z88Q9K75Dr1hNfk3", "1ekwqaBZiW59fMAzrHAAhiKgxICL3jQjW", "1b3q32JL2KQjZKgJUEHWMQJky3RZxASVn", "1xGmO0AWVhxaMmV4_D5fH66ja3shED99d", "1e_XhPDmJOO1u4_pfLyqIYzMOb_V8U8vB", "1nkQ0IWVdWhPD2aGsnj-HqyrpPchaz8dB", "17V2Osv8mekpw4Aik80uP1Gszaq3gFAtZ", "1g_Z7Q_EzGqoB4lt9aB1NBOoGrURx4xMJ", "1ltFXbX5Um5mSuIg3IkZ2aDwqn4C-PHwk", "1xS_dCVaXCwTMkuXS3bOKoXj4mriFjgGo", "1h45JGsucxhzcxugVGlIJUNAF0QjsxaLy", "1Ex44AeipQw8ssnAPH7DAprTgdU3V3Br6", "1yXuR4XPyfnLFb5zzYI1SXC-VzHtKzomO", "1DlD1moMFwKaYI-76txZqFQ8kGLGeEHnL", "193e1LY73oULwh6tT2IB2du01Vw2iUHkf", "1I0_PMN8dPYJpN-Qb_-FvDkYGxmMD1pg5", "1f9VzmjbKPIbrz-aCCi4Bf9fAJxnM6L2n", "1tL75wOHH2pUkL1rztDPRD3Zhtb76IBs0", "1zzlML-mAELHE2sftg5G7mSnQ3Smx0kbV", "1UBnhrYYN8-EnvDgTiet3V6FbrJ4m1pDs", "11AUKdkpaNoBVPO6vGGFwPIQJlcz79i8P", "1jkA7yJzTChack-tEpZOULG4ov9ZRx0q5", "1pBA6BDeuj9lwDkOWvZVf48A2Kfn5j3lH", "1-umYftwLKvZKHiDKOV5koxUgYvBxsCjj", "1G-a-eYiXCyzWh0P-4NXLoemCb4Jd4lOC", "1jMN1qnQy5mW4VfdDvsPOhU1u1jRNqAqV", "1P5MbvTwoHhgTcDDHzpzWs8UbmzGgdSPu"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK + Home Office",
                "carpet": "1,830 Sq.Ft.",
                "superBuilt": "2,757 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,75,00,000"
            },
            {
                "typ": "3 BHK + Home Office",
                "carpet": "1,860 Sq.Ft.",
                "superBuilt": "2,796 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,80,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "2,050 Sq.Ft.",
                "superBuilt": "3,121 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 4,16,00,000"
            },
            {
                "typ": "3 BHK + Studio Annex",
                "carpet": "2,110 Sq.Ft.",
                "superBuilt": "3,160 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 4,25,00,000"
            },
            {
                "typ": "4 BHK + Maid Room",
                "carpet": "2,360 Sq.Ft.",
                "superBuilt": "3,540 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 4,75,00,000"
            },
            {
                "typ": "4 BHK + Maid Room",
                "carpet": "2,375 Sq.Ft.",
                "superBuilt": "3,556 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 4,77,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Pattandur Agrahara / Kadugodi Metro Station",
                        "dist": "2.4 km",
                        "time": "5 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Tech Park",
                        "dist": "2.5 km",
                        "time": "8 mins"
                    },
                    {
                        "name": "Bagmane Tech Park Whitefield",
                        "dist": "4.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Manipal Hospital Whitefield",
                        "dist": "3.5 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Forum Rex Walk / Park Square Mall",
                        "dist": "2.8 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "37.8 km",
                        "time": "45 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.975500,77.742500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.975500,77.742500",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "State-of-the-art Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Squash Court",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Open-Air Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Yoga & Meditation Lawn",
                "icon": "fa-om"
            },
            {
                "name": "Forest Tree Park & Walking Trails",
                "icon": "fa-tree"
            },
            {
                "name": "Children's Play Zone",
                "icon": "fa-child"
            },
            {
                "name": "Indoor Games Room",
                "icon": "fa-gamepad"
            },
            {
                "name": "Senior Citizen Court",
                "icon": "fa-user-friends"
            },
            {
                "name": "Badminton Court",
                "icon": "fa-volleyball-ball"
            },
            {
                "name": "24/7 Gated Security & Surveillance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 3,
        "title": "Prestige Raintree Park",
        "subtitle": "Luxury 3, 4 & 5 BHK Apartments on Varthur Main Road",
        "locationKey": "varthur-main-road-whitefield-bangalore",
        "locationName": "Varthur Main Road, Whitefield, East Bangalore",
        "bangaloreZone": "bangalore-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9488,
        "lng": 77.7471,
        "reraId": "PRM/KA/RERA/1251/446/PR/270824/006981",
        "priceDisplay": "₹2.90 Cr Onwards",
        "basePriceNum": 2.9,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "21 Acres",
        "towers": "18 Towers (2B + G + 19 Floors)",
        "totalUnits": "1,368 Units",
        "possession": "December 2028",
        "heroImage": "https://raw.githubusercontent.com/novaestatesrealtycompany/Projects/main/Prestige/Prestige-Raintree-Park/Images/1.png",
        "brochureUrl": "https://drive.google.com/file/d/1-0dFmhrx7gSyM60znh-MX5raKD7fxjMi/view",
        "brochures": (() => {
            const files = [{"id": "1-0dFmhrx7gSyM60znh-MX5raKD7fxjMi", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Prestige Raintree Park is an ultra-luxury landmark residential township by Prestige Group situated right opposite Varthur Lake in Whitefield. Spanning 21 acres with massive open green spaces, it comprises 18 high-rise towers offering sprawling 3, 4, and 5 BHK luxury residences. Built with world-class architecture, expansive decks, and elite community facilities, it offers seamless connectivity to major IT corridors and metro infrastructure.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1ogie1kpkKUxn8DHnegwD7z1pS01uq6VE", "1gsWB7ZgWBItVTQ_XyYbAKS8MabqWbwkK", "15aU_zghM2Num6GUplJ5YDF9Hu304TpMQ", "1ARxlOCJBwjsKnq10awuAyqcEfWzrcAjd", "1sWt9hiRa-S1Ohr3bXuv3mMAS-EFQE18p", "1YBr4MWc6z1Qq_PsSGHeUvCqQNOY98aFk", "1yVS4UX7EM-qbl6VFTnePx6b_XxYgEv3x", "1BHZc4StvLv7Z00b8QkM5jEx-eeBSSZhm", "10L05btNgsX4fb-ZyZuntG0Q4WVELeXyO"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury Apartment",
                "carpet": "2,005 Sq.Ft.",
                "superBuilt": "2,450 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,90,00,000"
            },
            {
                "typ": "3.5 BHK + Study",
                "carpet": "2,314 Sq.Ft.",
                "superBuilt": "2,850 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,45,00,000"
            },
            {
                "typ": "4 BHK Luxury Suite",
                "carpet": "2,600 Sq.Ft.",
                "superBuilt": "3,200 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 4,20,00,000"
            },
            {
                "typ": "5 BHK Grand Penthouse",
                "carpet": "3,300 Sq.Ft.",
                "superBuilt": "3,700 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 5,30,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Whitefield Metro Station",
                        "dist": "3.0 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Tech Park Whitefield",
                        "dist": "3.5 km",
                        "time": "10 mins"
                    },
                    {
                        "name": "Prestige Tech Park",
                        "dist": "6.0 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Manipal Hospital Whitefield",
                        "dist": "4.2 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Forum Value Mall / Nexus Whitefield",
                        "dist": "3.8 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "38.5 km",
                        "time": "50 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.948800,77.747100&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.948800,77.747100",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "State-of-the-art Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Squash & Badminton Courts",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Open-Air Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Yoga & Meditation Lawn",
                "icon": "fa-om"
            },
            {
                "name": "Lakeside Jogging & Walking Trails",
                "icon": "fa-running"
            },
            {
                "name": "Children's Play Zone",
                "icon": "fa-child"
            },
            {
                "name": "Indoor Games & Recreation Room",
                "icon": "fa-gamepad"
            },
            {
                "name": "Senior Citizen Alcove",
                "icon": "fa-user-friends"
            },
            {
                "name": "Multi-purpose Sports Arena",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "24/7 Gated Security & Multi-Tier Surveillance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 4,
        "title": "Prestige Southern Star",
        "subtitle": "Premium 1, 2, 3 & 4 BHK Apartments on Begur Road",
        "locationKey": "begur-road-akshayanagar-bangalore",
        "locationName": "Begur Road, Akshayanagar, South Bangalore",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.8712,
        "lng": 77.6258,
        "reraId": "PRM/KA/RERA/1250/303/PR/181124/007802",
        "priceDisplay": "₹81.75 Lakhs Onwards",
        "basePriceNum": 0.81,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "32.5 Acres",
        "towers": "14 Towers (2B + G + 27 Floors)",
        "totalUnits": "2,130 Units",
        "possession": "December 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1hPZMXXKNWuuTD-bvB3thGSNhbmlEQXL_",
        "brochureUrl": "https://drive.google.com/file/d/1plWqutYBsHPv6q_ouRqa-wo4CTDUNx9A/view",
        "brochures": (() => {
            const files = [{"id": "1plWqutYBsHPv6q_ouRqa-wo4CTDUNx9A", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Prestige Southern Star is an iconic luxury residential township by Prestige Group located on Begur Road, Akshayanagar, South Bangalore. Set across 32.5 acres with 80% dedicated open space and landscaped greens, it features 14 high-rise towers offering spacious 1, 2, 3, and 4 BHK apartments. Equipped with a 1,00,000 sq. ft. grand clubhouse and IGBC Pre-certified green building design, it delivers high-end community living close to Bannerghatta Road, Electronic City, and the Namma Metro Yellow Line.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1hPZMXXKNWuuTD-bvB3thGSNhbmlEQXL_", "13cJDz3jQomsNN0DUa3aQjMVw_is0L_0f", "1EM0kMMtRBQs1-DBRY-mBO70hq-_xaLho", "1Rqywd6-ggFgK8HzA6F0zEAlqLamZ8gaV", "19vySOyQGIO06gNCa6vsUngcf1TlRDR81", "1F1qQdoicf6nhHhv2Fcze1bdkG7EJzpAF", "1_iEMAWseMQXp6389S69y5BTQPvHWwcBc", "1v2QF5wAJnl3pLBzsz3OCXgk_L5w8qkxF", "1kvPOoRG1cgqjZ7ZSDyrn81Il2W9YBQgH", "1l-bobKdgdGYyKy_5xXNzbdmwLQs3XX5D"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 BHK Smart Home",
                "carpet": "437 Sq.Ft.",
                "superBuilt": "695 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 81,75,000"
            },
            {
                "typ": "2 BHK Premium",
                "carpet": "703 Sq.Ft.",
                "superBuilt": "1,138 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,36,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "907 Sq.Ft.",
                "superBuilt": "1,463 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,76,00,000"
            },
            {
                "typ": "3 BHK + Home Office",
                "carpet": "1,308 Sq.Ft.",
                "superBuilt": "2,083 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,50,00,000"
            },
            {
                "typ": "4 BHK Magnus Suite",
                "carpet": "1,672 Sq.Ft.",
                "superBuilt": "2,774 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,57,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Namma Metro Yellow Line Station",
                        "dist": "2.2 km",
                        "time": "5 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 1",
                        "dist": "5.8 km",
                        "time": "12 mins"
                    },
                    {
                        "name": "Silk Board Junction",
                        "dist": "4.7 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Fortis Hospital Bannerghatta",
                        "dist": "3.5 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Royal Meenakshi Mall",
                        "dist": "3.0 km",
                        "time": "7 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "45.0 km",
                        "time": "60 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.871200,77.625800&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.871200,77.625800",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Heated Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Olympic-Size Fitness Arena",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Badminton & Tennis Courts",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Open-Air Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Yoga & Wellness Zone",
                "icon": "fa-om"
            },
            {
                "name": "Jogging & Cycling Tracks",
                "icon": "fa-running"
            },
            {
                "name": "Kids Play Area & Creche",
                "icon": "fa-child"
            },
            {
                "name": "Indoor Recreation Room",
                "icon": "fa-gamepad"
            },
            {
                "name": "Senior Citizen Alcove",
                "icon": "fa-user-friends"
            },
            {
                "name": "Health & Medical Center",
                "icon": "fa-first-aid"
            },
            {
                "name": "24/7 Gated Security & Surveillance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 5,
        "title": "Prestige Avon",
        "subtitle": "Premium 2, 3 & 3.5 BHK Apartments on Thanisandra Main Road",
        "locationKey": "bellahalli-thanisandra-main-road-bangalore",
        "locationName": "Bellahalli, Thanisandra Main Road, North Bangalore",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "Residential Apartments",
        "lat": 13.0981,
        "lng": 77.6373,
        "reraId": "PRM/KA/RERA/1251/309/PR/131126/009097",
        "priceDisplay": "Starting from ₹1.73 Cr onwards",
        "basePriceNum": 1.73,
        "statusTag": "RERA Registered / Upcoming",
        "vastuRating": "Not officially published",
        "acres": "3.4",
        "towers": "3",
        "totalUnits": "260",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1UGYv0189ng1sQKYpApv0qokoxCmna90U",
        "brochureUrl": "https://drive.google.com/file/d/1zMMzDMQcA5QnDdf7QYyCIZJ286dCOCFo/view",
        "brochures": (() => {
            const files = [{"id": "1zMMzDMQcA5QnDdf7QYyCIZJ286dCOCFo", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Premium residential apartment development by Prestige Group at Bellahalli, Thanisandra Main Road, North Bangalore. Proposed development across approximately 3.40 acres featuring 260 apartments, three residential towers, landscaped open spaces and a clubhouse. Configurations include 2 BHK, 3 BHK and 3.5 BHK apartments.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1UGYv0189ng1sQKYpApv0qokoxCmna90U", "16bFNywePc3PT0xUJ_yBZfdq5Eky2acKh", "1G6hnwK1LAfSUkfVuS3eTd89jhWftGJd8", "16DbNYUnWtnPGrp3Hx4rPNrWQCzoqgakj", "1yQKtmnjwuN9CO15IRQRH7U_udVnVB53j", "12azMwOrVWeaO92uRdkiH0EZoryjX0j-1", "1nlCLplLf4iggBdrBTzz9uN-F6W-eJACX", "1jFU027hoP5HE-bCCVB_hoMkDLptGH6Lr", "1pf3tkem_2lS0cEu5r9Fj_YH3iakFv9Qd", "1JL3ETTzuSjZ-ZpVqZ913CcIZvzwy9WHc", "1CNP47CHjVZogqkNkQHUqtN1um8pofsul", "1Gle5o6xcFvt7SqMpMXdVjk0WIcs4XIci"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "1.73 Cr"
            },
            {
                "typ": "3 BHK",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "2.30 Cr"
            },
            {
                "typ": "3.5 BHK",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "2.78 Cr"
            }
        ],
        "connectivityCategories": [
            {
                "category": "",
                "icon": "fa-briefcase",
                "items": []
            },
            {
                "category": "",
                "icon": "fa-briefcase",
                "items": []
            },
            {
                "category": "",
                "icon": "fa-briefcase",
                "items": []
            },
            {
                "category": "",
                "icon": "fa-briefcase",
                "items": []
            },
            {
                "category": "",
                "icon": "fa-briefcase",
                "items": []
            },
            {
                "category": "",
                "icon": "fa-briefcase",
                "items": []
            },
            {
                "category": "",
                "icon": "fa-briefcase",
                "items": []
            },
            {
                "category": "",
                "icon": "fa-briefcase",
                "items": []
            },
            {
                "category": "",
                "icon": "fa-briefcase",
                "items": []
            }
        ],
        "googleMapEmbed": "https://maps.app.goo.gl/MQdo1hJ7jshvwGNc6",
        "googleMapUrl": "https://maps.app.goo.gl/MQdo1hJ7jshvwGNc6",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "fa-check"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-check"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-check"
            },
            {
                "name": "Indoor Games",
                "icon": "fa-check"
            },
            {
                "name": "Multipurpose Hall",
                "icon": "fa-check"
            },
            {
                "name": "Spa and Wellness Centre",
                "icon": "fa-check"
            },
            {
                "name": "Sky Lounge",
                "icon": "fa-check"
            },
            {
                "name": "Amphitheatre",
                "icon": "fa-check"
            },
            {
                "name": "Co-working Space",
                "icon": "fa-check"
            },
            {
                "name": "Badminton Court",
                "icon": "fa-check"
            },
            {
                "name": "Tennis Court",
                "icon": "fa-check"
            },
            {
                "name": "Jogging Track",
                "icon": "fa-check"
            },
            {
                "name": "Landscaped Gardens",
                "icon": "fa-check"
            },
            {
                "name": "Children's Play Area",
                "icon": "fa-check"
            },
            {
                "name": "EV Charging Parking",
                "icon": "fa-check"
            }
        ]
    },
    {
        "id": 6,
        "title": "Prestige Suncrest",
        "subtitle": "Integrated Mega Township & Luxury 1, 2, 3 & 4 BHK Residences",
        "locationKey": "electronic-city",
        "locationName": "Electronic City, Bengaluru",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "Residential Apartments",
        "lat": 12.821,
        "lng": 77.66,
        "reraId": "PRM/KA/RERA/1251/308/PR/170225/007512",
        "priceDisplay": "₹1.89 Cr - ₹2.10 Cr Onwards",
        "basePriceNum": 1.89,
        "statusTag": "Under Construction",
        "vastuRating": "Vaastu Compliant",
        "acres": "6",
        "towers": "2",
        "totalUnits": "437",
        "possession": "September 2028",
        "heroImage": "https://lh3.googleusercontent.com/d/133-vuSl6J1afWLqtcntIJkYyCnN9dRdL",
        "brochureUrl": "https://drive.google.com/file/d/13ix_C2Gav18akxQli4q2UB1WssyS_EJe/view",
        "brochures": (() => {
            const files = [{"id": "13ix_C2Gav18akxQli4q2UB1WssyS_EJe", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Premium residential complex spread across ~6 acres in Electronic City offering 1, 2, and 3-bedroom homes across two well-planned towers with landscaped podium greens and modern clubhouse amenities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["133-vuSl6J1afWLqtcntIJkYyCnN9dRdL", "15QH__bzwNVrUomw98q6Rz1uraHKWnwMs", "1qNlUfdH7nKKylTv5Gi_3a-HxMekqkpA9", "19bkQMJpK8ugrGTMa2XYvyF9Eb3ahFycX", "1iPJ1BjBBa7zBgGvDFLhOeiVUdvlHYfst", "1_ApwR6Tl1USBD6xsnkCj7ZDhddO1iwmv", "1aFpZSdTFVjOmJSDWjJU-2PPCvOxCK1B3", "148CXBqcqgkzESzeBijU8J7l1DHLD5aKx", "1dM-P4o0AQc-AVyLYWAJ1xrtOLJkPZZ2c", "1NJ86h0ysk0CqJsazPtZh6IQs_gNAaveA", "1qIhr4uLji0hFMKMd-ja1PNit-IG1kLuW", "1axXnqSbsd-m353JCUmIcihsbCxdmbfsE", "1RpEC8GpAw3zBtEsAOVCAGgmBiBxi7R_V", "1Msdh5-R6sjj6ekDjPQ-nwmdhBS8h6ChG", "13dU_qHrz0T7-5Wz6Sh4yfBUqwJNtcbeR", "1_Jmz51a0NuJ-ERmmjH7D0eoYVDgCZqya", "1aR4ihX08Afa4LAaafXXSAVe2Wj5rDJw6", "1YKVpGTo0yFoSxAUjnZkS3ez5zRVybRPf", "1o5MlfEGzrKO7muGF_v048Og_eVh_kzbZ", "1mujRLemIeTC5qnoRTqXlnyKyt415pn4z", "14ydT6ozzQffXMTSXldcpwuAU34JETm5T", "1b0TMHMLjku-WGnCMTe1j8vmLtO2bNwS8", "1DuT-X0y56eKNMviR2U6yWDtyWr4crHLa", "1gNGvC9sfthHLqnU_dd-1fUUc-aszFJra", "16c0vv9uvG68tI_hVMXd6cnWDiyF2LUKi", "1uxx_RuwfGD_PO_nMmwKJP6talsblAUQy", "1qy-Su0NokYMizh4D8Poqy0M4s-CFeOhk", "1FWGCL-tj5qEdUhOcYtUSQrmcnV2RXovD", "14hn3vo1F5YvLsqC1yHqXdIFMDD76L623", "1WmOHQ4kh_XsiSuLjpq7kvcA8sdh9Vvo6", "1TBkD-9Pve8OQABbTV71yF4IFlDwbmrkl", "1JPbFi6KijY2GL63M3fhzxnCkrzwytOmm", "1QT0Xh7-l-1896b1l_i7d1B2zwKGGIZEh", "1tWZq6AJINZJAYXFwvJchl02RUDBDbHJK", "1sW_VoUHvO-sgq_xZvkT1CYqQnpjax-vC", "1jS7mDpKRuf-eG_rm6UMf0jmzy0tJaDBw", "1JFHPXaN62S37fCvAb-gRMw6ijJOSjJr0", "1W0v3j_hMgSab8WBvghdVedXkqe3R3PZn", "1B6MWxSQSKoeDUOcRpPJ4M_geWmLg8Ilb", "1LHazqq_tV6-RETwuj-2kPL6AcgBhFh3t", "1ey1VnygC21fjNjq4lZRJFl-1TRtwR-q9", "1k5zE-DzKzxzSaOdfbI4-deWbtl9Jd1Qt", "1kPmbJo691g8_qtLx-38TXtFGjfjRfJ60", "1DSyaF5RJvPAyfqtopaFGtuXz3FQoQZvd", "1QDYF9IiKJoclU082HMgLZTXywiSHO-IS", "18rpuciuLi8qHFOCqIKc4msJ_8Dr4lxOR", "1NQhCnokWgaPlrgSSXU9kCC4kIHvNeFNc", "1eADRe5Q4iYSHxRxrXQ0q9Rv8JbZWJuhL", "1gIAYj2ebSPvb4W57uPNOInmh6iZbTRjp", "1RQcKupYx1k8EkrRv6AdXqilHjv6RObPs", "1mDIy0V_A9VwBNvr0qiFlEN_ONQPZa_sM", "1oQ5AxT9zh3SDK5vcDwROshE3qb7Iz5zN"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 Bed Classic (661-691 sft): On Request",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "2 Bed Optima (1222-1280 sft): On Request",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "3 Bed Aspire (1452-1510 sft): On Request",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "3 Bed Premia (1757-1771 sft): ₹1.89 Cr+",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "3 Bed Ultima + Home Office (1953-2005 sft): ₹2.10 Cr+",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            }
        ],
        "connectivityCategories": [],
        "googleMapEmbed": "https://maps.app.goo.gl/T91GkPD2UJMavcX29",
        "googleMapUrl": "https://maps.app.goo.gl/T91GkPD2UJMavcX29",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "fa-check"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-check"
            },
            {
                "name": "Kids Pool",
                "icon": "fa-check"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-check"
            },
            {
                "name": "Co-working Space",
                "icon": "fa-check"
            },
            {
                "name": "Home Theatre",
                "icon": "fa-check"
            },
            {
                "name": "Unisex Spa & Salon",
                "icon": "fa-check"
            },
            {
                "name": "Badminton Courts",
                "icon": "2"
            },
            {
                "name": "Cricket Pitch",
                "icon": "fa-check"
            },
            {
                "name": "Skating Rink",
                "icon": "fa-check"
            },
            {
                "name": "Pet Park",
                "icon": "fa-check"
            },
            {
                "name": "Amphitheatre",
                "icon": "fa-check"
            },
            {
                "name": "Jogging Track",
                "icon": "fa-check"
            },
            {
                "name": "Creche",
                "icon": "fa-check"
            },
            {
                "name": "Convenience Store",
                "icon": "fa-check"
            }
        ]
    },
    {
        "id": 7,
        "title": "Prestige Somerville",
        "subtitle": "Integrated Mega Township & Luxury 1, 2, 3 & 4 BHK Residences",
        "locationKey": "whitefield",
        "locationName": "Ramagondanahalli, Whitefield, Bengaluru",
        "bangaloreZone": "bangalore-east",
        "typeKey": "apartment",
        "typeLabel": "Residential Apartments",
        "lat": 12.9547,
        "lng": 77.7472,
        "reraId": "PRM/KA/RERA/1251/446/PR/290224/006660",
        "priceDisplay": "₹1.98 Cr - ₹5.85 Cr",
        "basePriceNum": 1.98,
        "statusTag": "Under Construction",
        "vastuRating": "Vaastu Compliant",
        "acres": "6.58",
        "towers": "2",
        "totalUnits": "306",
        "possession": "December 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1iyl-aJca14o0RG-cZnUt4leDdrqfK25h",
        "brochureUrl": "https://drive.google.com/file/d/1_tY69wAWfdnhe062vB_K42hefxYPHeMo/view",
        "brochures": (() => {
            const files = [{"id": "1_tY69wAWfdnhe062vB_K42hefxYPHeMo", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "A joint venture by Zonasha & Prestige Group on Marathahalli-Whitefield Road featuring 2, 3, 3.5 & 4 BHK apartments and duplexes with 84% open amenity space, 100,000 sft greenery, and unobstructed views of Varthur Lake.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1iyl-aJca14o0RG-cZnUt4leDdrqfK25h", "1_xF9x0oI4joPxLpJ0dueNW6PxOFRBXss", "1Okz3ZSRUCUlARnleGd1Sn9qa4YrJkWKj", "1KGC3XoiV5qznY-sJp2nSnxy5pPyu1O08", "11cywhTPdithBt7PVPtUFw_m_IXqJ01zd", "1UQ9WxV1VsOW4Y8gbb6rS1HNMui4KgIWf", "136ydsrZpL-rTS4ke9KdCrX_JsflVg-Lz", "1rB3mRhDX6vrN9o7nvOd3q3hC8HPqYeSi", "1JAhKbetv6Efir3qp_5-SKIVRvJUNsG-E", "1JvKOJpcLOXTVust8ruqiakw6Ej_u7xK5", "1ycIqWP6Z-G1x5LsVgZGi8c0gzDx82OqK", "1Rjvar6tEp-tln0uvGZgCCaQ-7nQ8tbmH", "1MH4gaRJK8pCyTfldGo33btKto5yMwptM", "1I-RO_9dQ3THZDegmOEap9bM_Tld8HlTn", "1lsfcavoYPqasLJHo0C4slEztctVPewWg", "1l1LaT4hcJt3izVHSDIfDELv93-WGwyv_", "1XcURWrv0w3n0DW5nmo-V7rHMPMpfGCSp", "1NYLs8RGrpvXo1vhrmtAzdf94nt3u30Nj", "19Hwp3sYQHtLtquD-8iJAuCCZuWycZRBa", "1Qn0skP0CnTI1PRRljVcCzCSkiBvPP1F3", "12HbM6ZTqju7mL2cfAgAZM_eqDy8l7tRv", "15z6O9-J8852JDw_eUfXj1LRn-1s7qAFP", "1qk5yNGAZtcBFcfuE3azrgz8sMRD91F2g", "1PAKKvQPjypZk_k605HqLgwmbvJe18KFK", "1H8Uz2NbHm4MLCMadWF6wRSLMeAGGzrt-", "1R-mP3KTCLOUjqRw8SfM-LxEaJWe1f32r", "1sUa47hahl7ex7gl2Lq-hKu89C1WPsigA", "1rix84gP-6Fm1RPbcsnBhtKA1wqeE36Fq", "14FsLc0IDI0rV4YB1_aGt0FYbF_CfvsDj", "1g5gLIyYhP4_9a5SdBBoXSKLEIQrk__Fe", "1jYlKt_xywgW3vk4anjGI-mQEGDfJTvNu"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 Bed 2T (1203-1547 sft): ₹2.29 Cr+",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "3 Bed 3T (1773-2295 sft): On Request",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "3.5 Bed 3T (1962 sft): On Request",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "3.5 Bed 4T Duplex (2724 sft): On Request",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "4 Bed 4T (2616 sft): ₹3.80 Cr+",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "4 Bed 4T Duplex (3543 sft): On Request",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            }
        ],
        "connectivityCategories": [
            {
                "category": "Nexus Mall Whitefield: 1-3 km",
                "icon": "Outer Ring Road & Sarjapur Road: 15 mins",
                "items": [
                    {
                        "name": "Manipal & Vydehi Hospital: 1-3 km",
                        "dist": "ITPL & SAP Labs: 3-5 km",
                        "time": "Kadugodi Purple Line Metro: 4 km"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://maps.app.goo.gl/FCYxkXRn29zMEKwLA",
        "googleMapUrl": "https://maps.app.goo.gl/FCYxkXRn29zMEKwLA",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "G+2"
            },
            {
                "name": "Lap Pool",
                "icon": "fa-check"
            },
            {
                "name": "Kids Pool",
                "icon": "fa-check"
            },
            {
                "name": "Jacuzzi",
                "icon": "fa-check"
            },
            {
                "name": "Triple Height Badminton Court",
                "icon": "fa-check"
            },
            {
                "name": "Futsal Court",
                "icon": "fa-check"
            },
            {
                "name": "Multipurpose Court",
                "icon": "fa-check"
            },
            {
                "name": "Mini Theatre",
                "icon": "fa-check"
            },
            {
                "name": "Gymnasium & Outdoor Gym",
                "icon": "fa-check"
            },
            {
                "name": "Spa",
                "icon": "fa-check"
            },
            {
                "name": "Lakeside Jogging Track",
                "icon": "fa-check"
            },
            {
                "name": "Amphitheatre",
                "icon": "fa-check"
            },
            {
                "name": "Barbeque & Picnic Area",
                "icon": "fa-check"
            },
            {
                "name": "Yoga & Meditation Cabana",
                "icon": "fa-check"
            }
        ]
    },
    {
        "id": 8,
        "title": "Prestige White Meadows (Clover Leaf)",
        "subtitle": "Integrated Mega Township & Luxury 1, 2, 3 & 4 BHK Residences",
        "locationKey": "whitefield",
        "locationName": "Sathya Sai Layout, Whitefield, Bengaluru",
        "bangaloreZone": "bangalore-east",
        "typeKey": "sky-villa-bungalow",
        "typeLabel": "Ultra-Luxury Sky Villas & Independent Bungalows",
        "lat": 12.976,
        "lng": 77.752,
        "reraId": "PRM/KA/RERA/1251/446/PR/071124/007202",
        "priceDisplay": "₹6.38 Cr - ₹12.00 Cr+",
        "basePriceNum": 6.38,
        "statusTag": "Ready to Move",
        "vastuRating": "Vaastu Compliant",
        "acres": "28.5",
        "towers": "4",
        "totalUnits": "280 (214 Sky Villas + 66 Bungalows)",
        "possession": "",
        "heroImage": "https://lh3.googleusercontent.com/d/1WBTDY35u5E7rVcucx8QAglUwaJcwpR0H",
        "brochureUrl": "https://drive.google.com/file/d/1EhwwnrjiiigW0hkAIkIE8QotzK4SJ_KS/view",
        "brochures": (() => {
            const files = [{"id": "1EhwwnrjiiigW0hkAIkIE8QotzK4SJ_KS", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Ultra-luxury 28.5-acre hillock development in Whitefield offering 214 Sky Villas across 4 high-rise towers (up to 27 floors, including Clover Leaf Tower 3) and 66 stepped-terrace Independent Bungalows, complete with centralized VRV AC and The White Lake Club.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1WBTDY35u5E7rVcucx8QAglUwaJcwpR0H", "1nPvMkWz_UDFq8jSteT7y4wArYH9tAXRF", "1cUpCl3RnhmB7J4D0Zqvv-0WdyLAw9rjg", "1GUxuZZQnMEjrxNbKUndIrHejSbzpxX1d", "1sLPFAW_nPfdOGljYmpJo3ai-R_XRr0Im", "1msCvdKcWiPLdvpGDSNpf-h5XwZ3Yvzbf", "1PtmQ5Y120TSEwz-57njVAMOqGI3YRCad", "1_q90UyHSaNHauLsax1RllFCHtER4K8h-", "1_v5NO-_Jz6Egp_lBePq5j_gLnEKrvpIe", "1cORCtUoDH6czw1NiQzq7qVwFzGF1jCoC", "1Tmv6jI4RQu2eUboFBrBtVrmbbjTGEqAt", "188-VBo-gibDvCgRgQ7MJtSS8C_-t5cKL", "1Zf4y-H_IkSseV3Ut0bLXg-Q9xlz0Pis6", "1uPMWhcqJJW3sx2tVaD7ZAJwgIUFov4Rw", "1YJrw0SFTIFBUXO2QuQaUQ1yWXTo0jxwj", "1-gRMhRskWvTVhuzw6u5BGZfE1m85QPNT", "1pVAA7t8a0OoXdGLxsnPy_BmgFkoltFOy", "1kRFNtyj_MuuUvbkRAO1p2CI-ent_U-9d", "1MJlFVQy4ANeHwek7mw-1YW4KtJcQwVp-", "1tvjd9SI4RRLXnvF9l8lT4fEdh7MTQxOe", "1RIPDZN_Y4muHiICV50HqwV2B5xi9o9ue", "1LPF3oUwab6HvyzHg5GSs-CBxkehp8Dhm", "1158E8IZLGjlYKPuBB39rnqDzeCwbRul_", "1aRHrL_UIUL3iKG8Luc_5MD7tCSrTJiIU", "1TUd5hgiN4EWkinUxgNBO0vMmngqxvFUJ", "1XAsPeTNx3oz6iKmOlBfsSjmnzzJNKkec", "1tneUNFVIl6_sFtdZjxkvgocnFfRz-tlU", "1bn-hy3OzQsv5XjmnhM0KiG0INVX6wvDD", "1mbtqKb8M2AAtxZdSaBC5DS_klyxYvHyc", "198RPgspRIXd4BPJZwkFFxEkc850CatjR", "1QQ31j3rOb4hYGlMlRUvn9c_lsIx6crFa", "1_PwLSwDvSAGGkttACRM5UioBjtC-rLDT", "1xyADsS5mSv0Zd8_Jo4fgOrS0eoCHanHy", "14Irja8XEd-g_dlPF8Wb7XGoInk1GaIJR", "1PsQF1Q05qxxqTSd13gWAxI_0SfN_JR3A", "1tKCPLK1a3xM3OLCVj30AGIhicIVJQHCk", "1A0-IO1Wer1BtV_QzYynfq8VJgd6yCPRN", "1gTYddTS7K_4uzL6-FjxmwgGPwiOVhTiJ", "1p_ZpJwF0rGk6hZk-6EB1zAbq4KvIIxmy", "1ngUnrbu3KxgqtrUDMgmrsmlCZmZoUlc1", "1A6BVf23KuqsaJ7OoaAhXkga3omj41Sbp", "1RbjqLBAzoVIc5L0nTqHrRet6B4SS9khA", "1zl2k1Oa28Kkpltee7bQ93MpB8IQK3mY5", "1xJjbxbSzXhaUIR61hgsIX7bZ2eftmOYu", "137jI44VOnouv2enQ1H-Ldt46Wv933FuO", "1-_WCm0l8kmAt7-t0OLfaFFo5BAnMCS7e", "15jrlrhZI8ILBphisgzw5bp4INAtWa9aB", "1-WfR93AsSfOuTnxsrof5HVC71INZfdPH"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Independent Bungalows Type A-E (5576-9396 sft): ₹8.21 Cr+",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "Clover Leaf 3 Bed A3/B3 (3557 sft): ₹5.11 Cr+",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "Clover Leaf 4 Bed Sky Villas A/A1/B/B1 (4044-4260 sft): ₹6.15 Cr - ₹7.80 Cr+",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "Sky Villas Single Level S-4BR (6652 sft): ₹6.46 Cr+",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "Duplex Sky Villas D/D1/D2/A2/B2 (7002-7854 sft): On Request",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            },
            {
                "typ": "Triplex & Penthouse T/P-5BR (11338-12066 sft): On Request",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": ""
            }
        ],
        "connectivityCategories": [
            {
                "category": "Whitefield Main Road: 2 mins",
                "icon": "Kadugodi Metro Station: 8 mins",
                "items": [
                    {
                        "name": "Nexus Mall & Sigma Tech Park: 1-3 km",
                        "dist": "Manipal & Vydehi Hospital: 1-3 km",
                        "time": "ITPL & Brigade Tech Gardens: 3-5 km"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://maps.app.goo.gl/fWYBTkmzeX454tRf8",
        "googleMapUrl": "https://maps.app.goo.gl/fWYBTkmzeX454tRf8",
        "amenities": [
            {
                "name": "The White Lake Clubhouse",
                "icon": "fa-check"
            },
            {
                "name": "2 Swimming Pools & Lap Pool",
                "icon": "fa-check"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-check"
            },
            {
                "name": "Squash Court",
                "icon": "fa-check"
            },
            {
                "name": "Badminton Court",
                "icon": "fa-check"
            },
            {
                "name": "Tennis Court",
                "icon": "fa-check"
            },
            {
                "name": "Billiards",
                "icon": "fa-check"
            },
            {
                "name": "Mini Theatre",
                "icon": "fa-check"
            },
            {
                "name": "Separate Men & Women Health Club",
                "icon": "Steam & Sauna"
            },
            {
                "name": "2 Party Halls",
                "icon": "fa-check"
            },
            {
                "name": "Coffee Shop & Convenience Store Provision",
                "icon": "fa-check"
            },
            {
                "name": "Children's Play Area",
                "icon": "fa-check"
            },
            {
                "name": "BBQ Counters",
                "icon": "fa-check"
            }
        ]
    },
    {
        "id": 9,
        "title": "SOBHA OneWorld",
        "subtitle": "Integrated Mega Township & Luxury 1, 2, 3 & 4 BHK Residences",
        "locationKey": "greater-whitefield-hoskote-bangalore",
        "locationName": "Old Madras Road, Hoskote Toll, Greater Whitefield, East Bangalore",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.0722,
        "lng": 77.7958,
        "reraId": "PRM/KA/RERA/1250/304/PR/080526/008634",
        "priceDisplay": "₹1.12 Cr Onwards",
        "basePriceNum": 1.12,
        "statusTag": "New Launch",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "48.4 Acres",
        "towers": "14 Wings / Towers (3B + G + P + 46/47 Floors)",
        "totalUnits": "3,484 Units",
        "possession": "July 2032",
        "heroImage": "https://lh3.googleusercontent.com/d/16tjcgIONH5YiPdhw72rZexpKt_g0wjuS",
        "brochureUrl": "https://drive.google.com/file/d/1N8N5kz5HOXLd_7f33Slob5Ris1KnizZk/view",
        "brochures": (() => {
            const files = [{"id": "1N8N5kz5HOXLd_7f33Slob5Ris1KnizZk", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "SOBHA OneWorld is a next-generation mega-township spanning 48.4 acres along Old Madras Road in Greater Whitefield. Featuring 14 ultra-high-rise residential towers rising up to 47 floors, the development offers 1, 2, 3, and 4 BHK luxury residences set within 80% open green space. Designed with global themed lifestyle realms, a 120,000 sq. ft. 3-tier grand clubhouse, a 65,000 sq. ft. low-rise retail high street, and a 90m-diameter international cricket ground, it delivers an all-inclusive self-sustaining community right at the STRR and Bengaluru-Chennai Expressway junction.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["16tjcgIONH5YiPdhw72rZexpKt_g0wjuS", "1o4v6NiZ8v8l9MAlx3BPMXMbu1n4e05eF", "1-mWosnb90mbPKRCZKX5iGhok1nobXvAu", "1g6n6qRa7MDY_ibQm8p64yy9D306P5MJc", "1eE6JemRSztVFhQdwlXnXKKQPNxLgeidS", "1BuyPAKn5lWA62_MycrV4sRGOJ_xi0f7e", "1S1QJzuZEMwtEF6OiLgelOB9laDHDa6tn", "1kN4qcw0NF1I4C3d8A6fC0dH0bX4mfEWN", "1W6aPFcPfm9rsbO8o9ani2SkLEzIHm1uJ", "1Ugg3RM14fKqk8HqWY7PrUkMgaWlMoj8L", "1VrMY2p2IqFYOrqODSntLXkRyFcsQUVPf", "1nxDmEZxEfW2YBeVHNbDuP4BX0x8K81pU", "1xNMF4gbuYdLZmbXHOpLUIGdGmi3DCXcb", "1lcT0k0t6dx4QN59Iv9A_wFphyQrd2HHu", "1AY87ymnfp1HB4CU2r6OO4oxPwczhUMEf", "1MeDu8rYT3IkIdMItfnj3oB_nKQyx7bwb", "1PRtBTTdjutNzy3sL2fgrdW35hzwvY4Vs", "1SHHP-wI4WK31BAD0hA3lJu02QfNOxBKC"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 BHK Smart Home",
                "carpet": "432 Sq.Ft.",
                "superBuilt": "734 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,12,00,000"
            },
            {
                "typ": "2 BHK Luxe",
                "carpet": "743 Sq.Ft.",
                "superBuilt": "1,200 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,63,00,000"
            },
            {
                "typ": "2 BHK Grande",
                "carpet": "850 Sq.Ft.",
                "superBuilt": "1,350 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,85,00,000"
            },
            {
                "typ": "3 BHK Luxe",
                "carpet": "960 Sq.Ft.",
                "superBuilt": "1,511 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,34,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,111 Sq.Ft.",
                "superBuilt": "1,838 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,81,00,000"
            },
            {
                "typ": "4 BHK Luxe",
                "carpet": "1,276 Sq.Ft.",
                "superBuilt": "2,096 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,33,00,000"
            },
            {
                "typ": "4 BHK Grande",
                "carpet": "1,486 Sq.Ft.",
                "superBuilt": "2,415 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,86,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Kadugodi / Whitefield Metro Station",
                        "dist": "8.5 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Expressway & Highways",
                "icon": "fa-road",
                "items": [
                    {
                        "name": "STRR & Bengaluru-Chennai Expressway (NE7) Junction",
                        "dist": "0.5 km",
                        "time": "2 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Tech Park Whitefield",
                        "dist": "12.0 km",
                        "time": "20 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Orion Uptown Mall Hoskote",
                        "dist": "1.2 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "MVJ Hospital & Medical College",
                        "dist": "3.0 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "36.0 km",
                        "time": "40 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.072200,77.795800&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.072200,77.795800",
        "amenities": [
            {
                "name": "One Club 120,000 Sq.Ft. Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "90m-dia Cricket Ground & Football Arena",
                "icon": "fa-football-ball"
            },
            {
                "name": "One Emporium 65,000 Sq.Ft. High-Street Retail",
                "icon": "fa-store"
            },
            {
                "name": "Olympic-Length Swimming Pool & Kids Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "State-of-the-art Fitness Center & Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Badminton, Tennis & Squash Courts",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Open-Air Amphitheatre & Exhibition Square",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Tuscan Gardens & Reflexology Walkway",
                "icon": "fa-tree"
            },
            {
                "name": "750m Jogging & Cycling Track",
                "icon": "fa-running"
            },
            {
                "name": "Oasis Trail & Rainforest Experience",
                "icon": "fa-leaf"
            },
            {
                "name": "Children's Play Park & Activity Deck",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Gated Township Security & Smart Surveillance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 10,
        "title": "SOBHA Altair",
        "subtitle": "Ultra-Luxury 3 & 4 BHK Residences off Sarjapur Road",
        "locationKey": "hadosiddapura-sarjapur-road-bangalore",
        "locationName": "Hadosiddapura, off Sarjapur Road, East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.915,
        "lng": 77.685,
        "reraId": "PRM/KA/RERA/1251/446/PR/070126/008388",
        "priceDisplay": "₹3.55 Cr Onwards",
        "basePriceNum": 3.55,
        "statusTag": "New Launch",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.3 Acres",
        "towers": "3 Towers (3B + G + 18 Floors)",
        "totalUnits": "207 Units",
        "possession": "May 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1rWTvg-uxm2MAEuL5yl0lnHFu-3g0__po",
        "brochureUrl": "https://drive.google.com/file/d/1l97-Z2N9wZLryoHB5nl1_xZD4m2HCCxV/view",
        "brochures": (() => {
            const files = [{"id": "1l97-Z2N9wZLryoHB5nl1_xZD4m2HCCxV", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "SOBHA Altair is an ultra-luxury residential enclave by SOBHA Limited located in Hadosiddapura, just off Sarjapur Main Road, Bengaluru. Spanning 3.3 acres with low-density planning, it features 3 towers comprising 207 exclusive 3 and 4 BHK luxury residences. Located strategically close to major IT hubs like Embassy TechVillage and RMZ Ecoworld, the project offers high-end lifestyle amenities, landscaped greens, and meticulously crafted architectural spaces.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1rWTvg-uxm2MAEuL5yl0lnHFu-3g0__po", "1xnPFnhn9ZmzS8TnusP2dX5GASqaKQqpi", "1bDcEzf2SgtThEO2fbHoMqqV6wJ9_vcVz", "19VTEMaB9Elbq8bW1CeyNEWeGvQSowXKD", "1gB0kOeScv4HB8eDWLA97fRtUOa8Q5pDu", "11ZwnvrikJrRHxCL0kF2AiZ0HMKYBkpum", "1DKiSG3wW_co1Ef5cmEUNvr5GgmPjfktX", "15O8GtzvSPzw8blqpqnhhqRTf3bvZ3hu8", "1_H6Mdf0aeds5PbrI3pNGwnpzUrJ6G7tR", "1XxBegMEWhkXRQTRA94IEPNJReBF3iTTI", "12plmFYyodMkYzYEJMKhOVcHILvF30ADb"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury Apartment",
                "carpet": "1,020 Sq.Ft.",
                "superBuilt": "1,894 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,55,00,000"
            },
            {
                "typ": "3.5 BHK + Study",
                "carpet": "1,210 Sq.Ft.",
                "superBuilt": "2,248 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 4,29,00,000"
            },
            {
                "typ": "4 BHK Luxury Suite",
                "carpet": "1,330 Sq.Ft.",
                "superBuilt": "2,465 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 4,68,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Embassy TechVillage",
                        "dist": "3.8 km",
                        "time": "15 mins"
                    },
                    {
                        "name": "RMZ Ecoworld Sarjapur Road",
                        "dist": "4.1 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Transit Hubs",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Silk Board Junction",
                        "dist": "9.3 km",
                        "time": "25 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "D-Mart Sarjapur Road",
                        "dist": "0.9 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Manipal Hospital Sarjapur Road",
                        "dist": "5.5 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "44.0 km",
                        "time": "55 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.915000,77.685000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.915000,77.685000",
        "amenities": [
            {
                "name": "Grand Clubhouse & Indoor Facilities",
                "icon": "fa-building"
            },
            {
                "name": "Leisure & Lap Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Outdoor Fitness Corner & Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multi-purpose Sports Courts",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "Open-Air Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Yoga & Wellness Zone",
                "icon": "fa-om"
            },
            {
                "name": "Jogging & Walking Track",
                "icon": "fa-running"
            },
            {
                "name": "Children's Play Area & Creche",
                "icon": "fa-child"
            },
            {
                "name": "Nature's Pavilion & Gardens",
                "icon": "fa-tree"
            },
            {
                "name": "Reflexology Garden",
                "icon": "fa-shoe-prints"
            },
            {
                "name": "Indoor Games & Lounge",
                "icon": "fa-gamepad"
            },
            {
                "name": "24/7 Gated Security & Surveillance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 11,
        "title": "SOBHA Townpark",
        "subtitle": "New York-Themed Integrated Township & Luxury 2, 3 & 4 BHK Residences",
        "locationKey": "hosur-road-electronic-city-bangalore",
        "locationName": "Hosur Road, Near Electronic City, South Bangalore",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.8398,
        "lng": 77.683,
        "reraId": "PR/230125/007418",
        "priceDisplay": "₹1.75 Cr Onwards",
        "basePriceNum": 1.75,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "33.7 Acres",
        "towers": "14 Towers (2B + G + 44 Floors)",
        "totalUnits": "2,104 Units",
        "possession": "December 2028",
        "heroImage": "https://lh3.googleusercontent.com/d/1Uur6f70dOmPsCsHMC4Q3YCzphl-RNmQN",
        "brochureUrl": "https://drive.google.com/file/d/1egDXnASmfSNIcOwdx9artNGmdNbSlxuF/view",
        "brochures": (() => {
            const files = [{"id": "1egDXnASmfSNIcOwdx9artNGmdNbSlxuF", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "SOBHA Townpark is a massive New York City-inspired integrated residential township by SOBHA Limited located on Hosur Road near Electronic City, Bangalore. Spanning 33.7 acres with over 70% open green space, it features high-rise towers rising up to G+44 floors offering luxury 2, 3, and 4 BHK residences. Inspired by iconic NYC landmarks, the township features 3 exclusive clubhouses spanning 56,000 sq. ft., an 11-acre Central Park, Bangalore's first residential 90m-diameter Liberty Cricket Ground, and themed lifestyle zones with exceptional connectivity to Electronic City IT hubs and the upcoming Yellow Line Metro.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1Uur6f70dOmPsCsHMC4Q3YCzphl-RNmQN", "1SYsAjrgbsxSGjURUCF4-arZezD1vyeP2", "14xtQkW8UFhizR5SzJWIffQK_oT8-_wU0", "19s5ua03PywES-3XZgBnm-KJeDpnxHNpJ", "1qOH92HsyD_EXSmjAM4JqA_hAHmVBTTYr", "1dmCxqsuuJZVr_DQf228JCUUxG2jQlOY8", "1GYLlOQtmEkGGqTrVxPyHiw40PpxRT49m", "1mIS_R8oTTBhnxQhXEvS8bHyQxHN9CEC4", "1oRSKJbWWVmUUL5nNLEpEy0SI_cSJi1BZ", "1tSJ-iI5uYALKQNNxavVr5sIfp9d_YOQ0", "1pR8oEAF1AgsIb0gRIZI9MQT91vPoFwGU", "1qF0bv36eBMTYCTb3tyQ4BnW5_i_WDCoZ", "1CgtAt02H0nx--Z3F1rnT1mrWpsQDc6tj", "127R0_t3-bi9SDjoRSavVBHbp4L4VG6H5", "1cdvb4W1cQvVMw6C4mY6bRIPWa96eNTIF", "1aF3egBvTCZnLbGaaJbMcafRWjK-C_fhS", "1D_-4LFxJ70rrFrICQ1pqFzQ3t0sNtTXD"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Smart Home",
                "carpet": "840 Sq.Ft.",
                "superBuilt": "1,240 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,75,00,000"
            },
            {
                "typ": "3 BHK Luxe",
                "carpet": "1,020 Sq.Ft.",
                "superBuilt": "1,514 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,10,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,250 Sq.Ft.",
                "superBuilt": "1,842 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,50,00,000"
            },
            {
                "typ": "4 BHK New York Suite",
                "carpet": "1,600 Sq.Ft.",
                "superBuilt": "2,203 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,20,00,000"
            },
            {
                "typ": "4.5 BHK Penthouse",
                "carpet": "2,050 Sq.Ft.",
                "superBuilt": "2,800 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 4,10,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "`Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Yellow Line Metro Station (Electronic City / Bommasandra)",
                        "dist": "5.0 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 1 & 2",
                        "dist": "4.5 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Industrial Hubs",
                "icon": "fa-industry",
                "items": [
                    {
                        "name": "Attibele Industrial Area",
                        "dist": "3.0 km",
                        "time": "7 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Narayana Health City",
                        "dist": "5.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "D-Mart Chandapura",
                        "dist": "3.5 km",
                        "time": "8 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.839800,77.683000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.839800,77.683000",
        "amenities": [
            {
                "name": "65 mins",
                "icon": "fa-check"
            },
            {
                "name": "fa-plane`",
                "icon": "fa-check"
            }
        ]
    },
    {
        "id": 12,
        "title": "SOBHA Neopolis",
        "subtitle": "Greek-Themed Ultra-Luxury 1, 3 & 4 BHK Apartments off Marathahalli ORR",
        "locationKey": "panathur-road-kadubeesanahalli-bangalore",
        "locationName": "Panathur Main Road, Off Marathahalli - ORR, East Bangalore",
        "bangaloreZone": "bangalore-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9345,
        "lng": 77.6978,
        "reraId": "PRM/KA/RERA/1251/446/PR/200923/006269",
        "priceDisplay": "₹93.10 Lakhs Onwards",
        "basePriceNum": 0.93,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "25.86 Acres",
        "towers": "19 Towers (2B + G + 18 Floors)",
        "totalUnits": "1,875 Units",
        "possession": "December 2028",
        "heroImage": "https://lh3.googleusercontent.com/d/1B3h_MIh51WToDcgNLxSjF2BIxTGxeYm-",
        "brochureUrl": "https://drive.google.com/file/d/1FCBosMb4pSv1RPcYLPfPke1cJka7lljI/view",
        "brochures": (() => {
            const files = [{"id": "1FCBosMb4pSv1RPcYLPfPke1cJka7lljI", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "SOBHA Neopolis is a Mediterranean Greek architecture-inspired luxury residential township by SOBHA Limited located in Panathur, off the Marathahalli-Outer Ring Road (ORR) corridor. Spread across 25.86 acres with 78% open green space, it comprises 19 high-rise towers offering executive 1 BHK, 3 BHK, 3.5 BHK, and 4 BHK luxury residences. The township features 3 grand clubhouses totaling 77,850 sq. ft., Greek-themed landscaping, cascading water features, and seamless access to ITPL, Embassy TechVillage, and Prestige Tech Park.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1B3h_MIh51WToDcgNLxSjF2BIxTGxeYm-", "1VuxV6-pTPY5ER4Y3OsQAckdP3DlnOKxW", "12aIySwcXHFtv6LJPo1T5cpgAK7e688RG", "1jLcv07JqtitUu6qpdZ7f3xrraTm_dlol", "1-v5JrFfLnLrh4eauUX9X7WwJwO8dI2LX", "1Md1Tno4PvrMa1qRdKxkTqVVAZ633yBMy", "18wh8FnpYC1628hJ5CN1peDo2NicuH9tn", "16TUNnb1dxKVrVLA8TkPBMWQQOow1FMvo", "1La1MVNjDEfMkpY2-OfJbynLJL8jLCsCI", "1UK2b2NUML7ZCW1ONZ5g1KM_pQBgZ7mZv", "1WgNPZ58u2fFZhmf9H9zN2lgGqnShXRq8", "1gQctJ6kF8F0UJe8AKxGRigBQYew2UF-P", "1A4QKuQxMNOhcHcrT3Ddioal_EfVwhj0q", "1pDApRWPwBUoMcJi5KbzoSUatNDvKwL_R", "1Z83dVeibYXAc5sD1K9_2va3AnyIu6jNh", "11WSxHxYNobHRW0unX4clBDrQgNa_G5iw"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 BHK Executive",
                "carpet": "430 Sq.Ft.",
                "superBuilt": "660 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 93,10,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,060 Sq.Ft.",
                "superBuilt": "1,611 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,31,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,265 Sq.Ft.",
                "superBuilt": "1,915 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,74,00,000"
            },
            {
                "typ": "3.5 BHK + Study",
                "carpet": "1,430 Sq.Ft.",
                "superBuilt": "2,178 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,10,00,000"
            },
            {
                "typ": "4 BHK Royal Suite",
                "carpet": "1,630 Sq.Ft.",
                "superBuilt": "2,481 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,67,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Prestige Tech Park",
                        "dist": "2.7 km",
                        "time": "10 mins"
                    },
                    {
                        "name": "Embassy TechVillage ORR",
                        "dist": "2.8 km",
                        "time": "10 mins"
                    },
                    {
                        "name": "RMZ Ecoworld Bellandur",
                        "dist": "4.5 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Belandur Road Railway Station / Proposed Metro",
                        "dist": "1.5 km",
                        "time": "5 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Market Square Mall Sarjapur",
                        "dist": "6.0 km",
                        "time": "18 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "44.0 km",
                        "time": "55 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.934500,77.697800&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.934500,77.697800",
        "amenities": [
            {
                "name": "3 Grand Clubhouses (77,850 Sq.Ft.)",
                "icon": "fa-building"
            },
            {
                "name": "Meandering Pool & Aqua Park",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "State-of-the-art Fitness Center & Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Tennis Court & Cricket Practice Pitch",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "Open-Air Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Grecian Pergola Trail & Yoga Lawn",
                "icon": "fa-om"
            },
            {
                "name": "Sensory Garden & Leisure Walkways",
                "icon": "fa-tree"
            },
            {
                "name": "Children's Play Zone & Activity Park",
                "icon": "fa-child"
            },
            {
                "name": "Indoor Games & Recreation Lounge",
                "icon": "fa-gamepad"
            },
            {
                "name": "Senior Citizen Alcove",
                "icon": "fa-user-friends"
            },
            {
                "name": "Cascading Waterfalls & Fountains",
                "icon": "fa-water"
            },
            {
                "name": "24/7 Multi-Tier Gated Security & Surveillance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 13,
        "title": "SOBHA Magnus",
        "subtitle": "Eco-Luxe 3 & 4 BHK Residences on Bannerghatta Main Road",
        "locationKey": "bannerghatta-main-road-kothnur-bangalore",
        "locationName": "Bannerghatta Main Road, Kothnur, JP Nagar Phase 8, South Bangalore",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.8765,
        "lng": 77.5882,
        "reraId": "PRM/KA/RERA/1251/310/PR/131025/008160",
        "priceDisplay": "₹3.15 Cr Onwards",
        "basePriceNum": 3.15,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "5.85 Acres",
        "towers": "5 Wings / Blocks (2B + G + 9/18 Floors)",
        "totalUnits": "294 Units",
        "possession": "May 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1-G-ocCdgxXaLPKib4IOBZVeIPlX8w0xX",
        "brochureUrl": "https://drive.google.com/file/d/1EgEZV2s-7KF89KgF7jxMKdrtBJUtC8Ij/view",
        "brochures": (() => {
            const files = [{"id": "1EgEZV2s-7KF89KgF7jxMKdrtBJUtC8Ij", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "SOBHA Magnus is an eco-luxe residential project by SOBHA Limited located on Bannerghatta Main Road, South Bangalore. Set across 5.85 acres with over 3.5 acres of open green spaces and low-density biophilic planning, the development features 294 apartments across 5 wings offering spacious 3 and 4 BHK luxury residences. Designed for sustainable living, it features a 13,000 sq. ft. luxury clubhouse, dedicated lifestyle zones, and seamless connectivity to JP Nagar, Electronic City, and the upcoming Pink Line Metro.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1-G-ocCdgxXaLPKib4IOBZVeIPlX8w0xX", "1fQAn9lcoW5megAzZbVAB8_HycQoeqp9j", "1xAtqf-pBcUHyLnNFNSaAESPOSCThlJRi", "1lYLlCDc-YOu5ih0EHf9ZBHwtEY4VSxE2", "1e1daf0CbvQLluak9ZgCja8tUAqAYyS4R", "1DIuraPBXGgf5EbrqruJvtrW_JA5lbIkb", "1-S-WpRRWEvp56N-um4EsS9ZObxmorGm4", "1ryy2JptYsY6dCwweaxVTuEJacz0u7eef", "1o_YAENL2-DEwW6osXAUnOnvF47F1lyZt", "14mc4f2r7V5esDg7AINUtgli-RPJAW3Wu", "1qC-2q_WbD16P9twremifPtkJRgTl8XVL", "1ieVgjrONBvwrUbX3rvXHVzam7nS3hWpZ", "1wOt1g4btubNLu9i87-x55WrSoZBS2AHv", "1xIx79gCbi77Wv-r6l4kwmx7viGWqoZKt", "10MPBR6jtj6nEH4C5beasgDPC04fIUI7A", "15SEnPZcRyM9KCB-NLqY6NLKUja2rXXFZ"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury Home",
                "carpet": "1,120 Sq.Ft.",
                "superBuilt": "1,750 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,15,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,190 Sq.Ft.",
                "superBuilt": "1,856 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,40,00,000"
            },
            {
                "typ": "3.5 BHK + Study",
                "carpet": "1,340 Sq.Ft.",
                "superBuilt": "2,089 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,59,00,000"
            },
            {
                "typ": "4 BHK Royal Suite",
                "carpet": "1,650 Sq.Ft.",
                "superBuilt": "2,578 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 4,43,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Upcoming Pink Line Metro Station (IIMB / JP Nagar)",
                        "dist": "2.0 km",
                        "time": "5 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 1",
                        "dist": "9.5 km",
                        "time": "20 mins"
                    },
                    {
                        "name": "Brigade Software Park",
                        "dist": "7.0 km",
                        "time": "19 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Jayadeva Hospital / Fortis",
                        "dist": "5.0 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "Christ University Bannerghatta Campus",
                        "dist": "1.0 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "45.0 km",
                        "time": "60 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.876500,77.588200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.876500,77.588200",
        "amenities": [
            {
                "name": "13,000 Sq.Ft. Luxury Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Biophilic Landscaped Gardens & Eco Trails",
                "icon": "fa-tree"
            },
            {
                "name": "Swimming Pool & Kids Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fully Equipped Fitness Center & Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multi-purpose Sports Courts",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "Mini Open-Air Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Yoga & Meditation Deck",
                "icon": "fa-om"
            },
            {
                "name": "Shaded Jogging & Cycling Track",
                "icon": "fa-running"
            },
            {
                "name": "Children's Play Zone",
                "icon": "fa-child"
            },
            {
                "name": "Pet Park & Trail",
                "icon": "fa-paw"
            },
            {
                "name": "Senior Citizen Zone & Seating Alcove",
                "icon": "fa-user-friends"
            },
            {
                "name": "24/7 Gated Security & Smart Surveillance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 14,
        "title": "SOBHA Infinia",
        "subtitle": "Ultra-Luxury Lake-Facing 3 & 4 BHK Residences at Agara Junction",
        "locationKey": "agara-junction-koramangala-bangalore",
        "locationName": "Agara Junction, Koramangala 1st Block / HSR Road, South-East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9245,
        "lng": 77.632,
        "reraId": "PRM/KA/RERA/1251/446/PR/030824/006957",
        "priceDisplay": "₹4.30 Cr Onwards",
        "basePriceNum": 4.3,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "4.71 Acres",
        "towers": "3 to 5 Wings / Towers (G + 12/14 Floors)",
        "totalUnits": "196 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1JkXkZhIpNH5J86fBOxOTN3ClH2l7PW6u",
        "brochureUrl": "https://drive.google.com/file/d/1jSra6kGRURyMpmXcjrauuGvf3rIZuGiK/view",
        "brochures": (() => {
            const files = [{"id": "1jSra6kGRURyMpmXcjrauuGvf3rIZuGiK", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "SOBHA Infinia is an ultra-luxury residential enclave by SOBHA Limited positioned centrally at Agara Junction, right at the intersection of Koramangala and HSR Layout. Spread across 4.71 acres with direct views of the sprawling Agara Lake, it features low-density planning housing 196 exclusive 3 and 4 BHK residences. Designed with top-tier cosmopolitan amenities, massive open spaces, and unmatched proximity to major tech corridors and lifestyle hubs, it represents elite central Bangalore living.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1JkXkZhIpNH5J86fBOxOTN3ClH2l7PW6u", "1Ao0uU-NOT0r69uWMDcLIKIaLlrFpnXT_", "1g4JECzwzFUOBmuGN-CwoMqnZMN9kXhBd", "1fxPcpSPJldC4ylz1MMJOS3zzsnREyUay", "1YXwZlN8ph48zFkAGSLtP-JMwlufvdzgQ", "1PCsJ4754aMataJu_kAsUbflyfH88ebnR", "1z0YOY-tbcd6zGkQLTLNm5RoabIy6BxxS", "1LC4ZdKXMptQlPF9V33M4PNeXoI368BAw", "1WJs3z3ymVPi15IZUryYwg2Cz5R7hCbab", "1j-DgTarSok1H5HSxDOTGIBXrgA6wtxO2", "1_GyvHfw1CFGCPWk5TkcFZWXY8PDzCSf4", "1YOLZQ1MbOiIyLmLPW2MSArqjnmfkqDWU", "1-ff_0yYUw1-wXussK894iQIrTMeWLbgr", "16HrlRxPRHEEWnagL9ONq2WnQBMUutxCc", "1E0PzBNVu1CKM6My-ZIqWYyxMkscp5xVj", "1qrSESYd_MKCsOY7aaQoHi3PNMRIhiFAk"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,220 Sq.Ft.",
                "superBuilt": "1,768 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 4,30,00,000"
            },
            {
                "typ": "3 BHK Lake-Facing Grande",
                "carpet": "1,410 Sq.Ft.",
                "superBuilt": "2,050 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 4,90,00,000"
            },
            {
                "typ": "4 BHK Luxury Residence",
                "carpet": "1,720 Sq.Ft.",
                "superBuilt": "2,500 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 5,21,00,000"
            },
            {
                "typ": "4 BHK Penthouse Suite",
                "carpet": "2,200 Sq.Ft.",
                "superBuilt": "3,264 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 6,20,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Nature & Views",
                "icon": "fa-water",
                "items": [
                    {
                        "name": "Agara Lake View (Directly Opposite)",
                        "dist": "0.1 km",
                        "time": "1 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "HSR Layout / Silk Board Junction",
                        "dist": "1.5 km",
                        "time": "5 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Prestige Tech Park / ORR",
                        "dist": "4.0 km",
                        "time": "10 mins"
                    },
                    {
                        "name": "Embassy GolfLinks Domlur",
                        "dist": "5.5 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Manipal Hospital Old Airport Road",
                        "dist": "4.8 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Forum Mall Koramangala",
                        "dist": "2.5 km",
                        "time": "7 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.924500,77.632000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.924500,77.632000",
        "amenities": [
            {
                "name": "20,000 Sq.Ft. Cosmopolitan Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Lake-Facing Observation Deck & Lounge",
                "icon": "fa-eye"
            },
            {
                "name": "Temperature-Controlled Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "State-of-the-art Fitness Center & Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Squash & Badminton Courts",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Open-Air Celebration Court & Plaza",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Yoga & Meditation Lawn",
                "icon": "fa-om"
            },
            {
                "name": "800m Peripheral Jogging & Cycling Track",
                "icon": "fa-running"
            },
            {
                "name": "Children's Play Zone & Park",
                "icon": "fa-child"
            },
            {
                "name": "Landscaped Sensory Gardens",
                "icon": "fa-tree"
            },
            {
                "name": "Indoor Games & Recreation Lounge",
                "icon": "fa-gamepad"
            },
            {
                "name": "24/7 Gated Security & Multi-Tier Surveillance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 15,
        "title": "SOBHA Ayana",
        "subtitle": "Tropical Forest-Themed Luxury 3 BHK Residences on Panathur Road",
        "locationKey": "panathur-road-balagere-bangalore",
        "locationName": "Panathur Main Road, Balagere, East Bengaluru",
        "bangaloreZone": "bangalore-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.932,
        "lng": 77.695,
        "reraId": "PRM/KA/RERA/1251/446/PR/030824/006958",
        "priceDisplay": "₹2.30 Cr Onwards",
        "basePriceNum": 2.3,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "6.28 Acres",
        "towers": "12 Wings / Towers (2B + G + 11 to 14 Floors)",
        "totalUnits": "683 Units",
        "possession": "December 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1S9-B-FFMStW4x8FYMuUphqQ_DG9Z-VvX",
        "brochureUrl": "https://drive.google.com/file/d/1jAfj4gBZjHlHijos5TgokoxuiHPVZlqf/view",
        "brochures": (() => {
            const files = [{"id": "1jAfj4gBZjHlHijos5TgokoxuiHPVZlqf", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "SOBHA Ayana is an exclusive luxury residential development by SOBHA Limited located on Panathur Main Road, Balagere. Spread across 6.28 acres as the final phase within the sprawling Dream Acres township, it features 683 premium 3 BHK apartments across 12 wings with zero common walls and 3 acres of dedicated tropical forestscape. Designed for immersive nature-integrated living, it offers superior privacy, multi-tier security, and seamless proximity to major tech parks like Prestige Tech Park, RMZ Ecoworld, and the Outer Ring Road.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1S9-B-FFMStW4x8FYMuUphqQ_DG9Z-VvX", "1g8FyffkFh5GaD-sljMaB9Z3Im6i4JYBu", "1rs0GLWJGTFpFlEjLCy-UAxslEuOK08oA", "16Igp2kKF3CzE3iDa9IEePF5Laj4Oo1Kq", "1qX8djvUt9n20ZS112LYngEvoRYYVT_t1", "1ZY7tlJtlCrD--WRZtsNVCbVTxF6ojo8K", "18B8dU9tuUeQGiLDvVParFK5RKCBPHJNt", "1zUXoD-M4FpGOk3GPKijY3RprnWa0mBNP", "1K9twM0sV04GDUkvsb2Ov4WUHJgnbMLLf", "1Fvt9CNZ0vVVxjDUGc7XK7hFo_cyz9Rtl", "1DzcWooOKrpUC8xJnTaZfazPtDPafEVhg", "10LTeF7rhq4fnIGXIbPhvZNH67X2Mvi2m"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Type C",
                "carpet": "1,116 Sq.Ft.",
                "superBuilt": "1,553 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,30,00,000"
            },
            {
                "typ": "3 BHK Type D",
                "carpet": "1,286 Sq.Ft.",
                "superBuilt": "1,789 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,71,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Prestige Tech Park & Cessna Business Park",
                        "dist": "5.3 km",
                        "time": "12 mins"
                    },
                    {
                        "name": "RMZ Ecoworld & Ecospace ORR",
                        "dist": "6.8 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Upcoming Namma Metro Station (Phase 2A)",
                        "dist": "2.0 km",
                        "time": "5 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Sakra World Hospital",
                        "dist": "6.5 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Nexus Shantiniketan Mall Whitefield",
                        "dist": "6.0 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "44.0 km",
                        "time": "55 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.932000,77.695000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.932000,77.695000",
        "amenities": [
            {
                "name": "Grand Clubhouse & Lifestyle Center",
                "icon": "fa-building"
            },
            {
                "name": "The Lanai Tropical Garden & Forestscape",
                "icon": "fa-tree"
            },
            {
                "name": "Swimming Pool & Kids Splash Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fully Equipped Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multi-purpose Sports & Activity Arena",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "Open-Air Celebration Court & Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Yoga & Meditation Lawn",
                "icon": "fa-om"
            },
            {
                "name": "Serenity Trail & Walking Paths",
                "icon": "fa-running"
            },
            {
                "name": "Children's Play Deck & Park",
                "icon": "fa-child"
            },
            {
                "name": "Indoor Games Lounge",
                "icon": "fa-gamepad"
            },
            {
                "name": "Senior Citizen Seating Alcove",
                "icon": "fa-user-friends"
            },
            {
                "name": "24/7 Gated Security & Multi-Tier Surveillance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 16,
        "title": "SOBHA Insignia",
        "subtitle": "Boutique Ultra-Luxury 3 & 4 BHK Residences in Bhoganahalli",
        "locationKey": "bhoganahalli-bellandur-bangalore",
        "locationName": "GEAR School Road, Bhoganahalli, Near Bellandur - ORR, East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9276,
        "lng": 77.6948,
        "reraId": "PRM/KA/RERA/1251/446/PR/030922/005212",
        "priceDisplay": "₹2.74 Cr Onwards",
        "basePriceNum": 2.74,
        "statusTag": "Ready to Move / Near Completion",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "0.97 Acres",
        "towers": "1 Tower (2B + G + 8 Floors)",
        "totalUnits": "33 Units",
        "possession": "March 2026",
        "heroImage": "https://lh3.googleusercontent.com/d/1weHHwuULCm4aOflkwK7CFRgG4ML825Pp",
        "brochureUrl": "https://drive.google.com/file/d/1QHZCgHK7WWjgoP9nmeq7REUPPVrushP6/view",
        "brochures": (() => {
            const files = [{"id": "1QHZCgHK7WWjgoP9nmeq7REUPPVrushP6", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "SOBHA Insignia is an exclusive, ultra-low-density luxury boutique enclave by SOBHA Limited located in Bhoganahalli, right off the Marathahalli-Outer Ring Road near Bellandur. Spanning 0.97 acres, this single-tower development features just 33 limited-edition 3 and 4 BHK luxury residences and duplexes. Built with precast technology and smart home integration, it offers maximum privacy, premium finishes, and walking proximity to major tech parks like Embassy TechVillage and RMZ Ecoworld.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1weHHwuULCm4aOflkwK7CFRgG4ML825Pp", "1sh7GcK2scRKb2wII4umPNbBe9znT9OzH", "1VSddy2G1ASbO-HjKR7x14jeYbm7ROad8", "19cMc7qGkFcseyZuWkuIdRkrgeLMsvJMo", "1UR36fv4nBuAlIxl1hYXo8gbZb3uaMVZ9", "1yMxpgSo_49i0AAYXr6vTi1NXesNEE3Tz", "1WYD3AHo2m__PtJ7ZdMTeoeJkfstpQG53", "1k6ZDwfoHf4nXj_W2Ty_WYz1CJQ9QvcCq", "11jpH9C7Ec-yk2GmUe_358jEpyvVBOVrK", "1NQjO5OzEbmaCJbpLoW1F2wDu0qEl0Tmp"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Executive",
                "carpet": "1,165 Sq.Ft.",
                "superBuilt": "1,819 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,74,00,000"
            },
            {
                "typ": "3.5 BHK Luxury Suite",
                "carpet": "1,524 Sq.Ft.",
                "superBuilt": "2,410 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,72,00,000"
            },
            {
                "typ": "4 BHK Sky Villa / Duplex",
                "carpet": "2,111 Sq.Ft.",
                "superBuilt": "3,419 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 5,78,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Embassy TechVillage",
                        "dist": "0.7 km",
                        "time": "3 mins"
                    },
                    {
                        "name": "RMZ Ecoworld Bellandur",
                        "dist": "1.1 km",
                        "time": "5 mins"
                    },
                    {
                        "name": "Prestige Tech Park",
                        "dist": "2.5 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Proposed Bellandur Metro Station (Blue Line)",
                        "dist": "2.4 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "GEAR Innovative International School",
                        "dist": "0.5 km",
                        "time": "2 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "44.0 km",
                        "time": "55 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.927600,77.694800&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.927600,77.694800",
        "amenities": [
            {
                "name": "Exclusive Residents Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Rooftop Swimming Pool & Kids Splash Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fully Equipped Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Reflexology Park & Garden",
                "icon": "fa-shoe-prints"
            },
            {
                "name": "Smart Home Automation & RFID Access",
                "icon": "fa-key"
            },
            {
                "name": "Open-Air Terrace Lounge & Seating",
                "icon": "fa-couch"
            },
            {
                "name": "Children's Play Deck",
                "icon": "fa-child"
            },
            {
                "name": "Landscaped Green Walkways",
                "icon": "fa-tree"
            },
            {
                "name": "Multi-Tier 24/7 Security & CCTV",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 17,
        "title": "Assetz Codename Sublime",
        "subtitle": "Low-Density Luxury 3 BHK Apartments off Old Madras Road",
        "locationKey": "hoskote-old-madras-road-bangalore",
        "locationName": "Off Old Madras Road (NH-75), Near MVJ Hospital, Hoskote, East Bengaluru",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.0785,
        "lng": 77.798,
        "reraId": "PRM/KA/RERA/1250/304/PR/081026/009004",
        "priceDisplay": "₹1.73 Cr Onwards",
        "basePriceNum": 1.73,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "11 Acres",
        "towers": "3 Towers (2B + G + 36 Floors)",
        "totalUnits": "800 Units",
        "possession": "December 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/12rEGqcnmfwDWhpWSKpTFbXMdzpRBagoA",
        "brochureUrl": "https://drive.google.com/file/d/1ovwEyKEBufTIbZgjpkRM0euPiTGTFaTE/view",
        "brochures": (() => {
            const files = [{"id": "1ovwEyKEBufTIbZgjpkRM0euPiTGTFaTE", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Codename Sublime is a low-density luxury residential enclave off Old Madras Road featuring 3 BHK high-rise residences with 81% open spaces and a 62,000 sq. ft. signature clubhouse.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["12rEGqcnmfwDWhpWSKpTFbXMdzpRBagoA", "1BQo-OyW_9k0DvesayMGhaZFxn-PlqsbH", "1_NY-SPgB84ogspJeDYbt6aQMDk4LvKLl", "1iociwCgkiDMkhRv6oecIKbIUCb9qK-BX", "18j_65ofJESuSKzALE43Gal0jPQZYn5lQ", "1AS-v3CJ_k8oW2Ap4q9BtAZfcOsgaJLsD", "1eo76snR956mf7cEabaqPKQfeG_MDHaxC", "1nOp67kuHuuV0OY--19Q96HtNgsnIHSn5"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Apartment",
                "carpet": "1,219 Sq.Ft.",
                "superBuilt": "1,735 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,73,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,358 Sq.Ft.",
                "superBuilt": "1,945 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,95,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "MVJ Hospital",
                        "dist": "1.2 km",
                        "time": "4 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Whitefield",
                        "dist": "14.0 km",
                        "time": "30 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "34.0 km",
                        "time": "40 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.078500,77.798000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.078500,77.798000",
        "amenities": [
            {
                "name": "Signature Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multi-sports Courts",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 18,
        "title": "Assetz Niwa & Neo",
        "subtitle": "Japanese-Inspired Luxury 3 BHK Residences near KIADB Aerospace Park",
        "locationKey": "bagalur-aerospace-park-bangalore",
        "locationName": "Bagalur, Beside KIADB Aerospace Park, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.1415,
        "lng": 77.6748,
        "reraId": "PRM/KA/RERA/1251/472/PR/220726/008831",
        "priceDisplay": "₹1.49 Cr Onwards",
        "basePriceNum": 1.49,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "5.67 Acres",
        "towers": "3 Towers (B + G + 29 Floors)",
        "totalUnits": "676 Units",
        "possession": "September 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1ofzmvuo1Zjqi-J87SJqxqKER2Yu1onBZ",
        "brochureUrl": "https://drive.google.com/file/d/1q3m4wdLOMU9TfbOqulo6MF35kXv5pIvW/view",
        "brochures": (() => {
            const files = [{"id": "1q3m4wdLOMU9TfbOqulo6MF35kXv5pIvW", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Niwa & Neo features Japanese nature-inspired high-rise residences beside KIADB Aerospace Park with 73% open green spaces and a 13,500 sq. ft. clubhouse.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1ofzmvuo1Zjqi-J87SJqxqKER2Yu1onBZ", "1PkhV6mRZUDO4pT5EiKwYONcOzQQCt8Zh", "1BpWyrXEnxFD6KruoToW4yfSYZgLPAnEO", "1-e6H_T6vFVrOg7bipZTO5iC38mFfaFKc", "1Nol-hCuzfYvdUesZxUdgrsZKo2InjhsT", "1YXDmMYQ28F1vnIAOVsHDi1XnqCOEer1f", "1z7M78g4YfSroMdlihfBYNz8Kp5hVMdmZ", "1aOAG5o1Ia7Yy6MlkmdImMHdr5qF0KG-1", "18GZob6oFxz-mE6-AMtOgOw5oTtBPCGKz", "1mRbgFVXhL2jzgAgN4-pNx3oInxaPTVf8", "1RoTTUNo73uv4EjoCQku6N2Yv_WlNG7cP", "1WuWrkJnOeYQOYW8ZV0XojGp_2t3UI-6k"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Smart Home",
                "carpet": "1,084 Sq.Ft.",
                "superBuilt": "1,518 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,49,00,000"
            },
            {
                "typ": "3 BHK Suite",
                "carpet": "1,277 Sq.Ft.",
                "superBuilt": "1,788 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,83,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Aerospace Park",
                        "dist": "0.5 km",
                        "time": "2 mins"
                    },
                    {
                        "name": "Shell Tech Centre",
                        "dist": "8.0 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "15.0 km",
                        "time": "20 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.141500,77.674800&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.141500,77.674800",
        "amenities": [
            {
                "name": "Japanese Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Resort Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Zen Gardens",
                "icon": "fa-tree"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 19,
        "title": "Assetz Mizu & Ki",
        "subtitle": "Nature-Infused Luxury Residences near KIADB Aerospace Park",
        "locationKey": "bagalur-aerospace-park-bangalore",
        "locationName": "Bagalur, KIADB Aerospace Corridor, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.142,
        "lng": 77.6755,
        "reraId": "PRM/KA/RERA/1251/472/PR/230726/008850",
        "priceDisplay": "₹1.52 Cr Onwards",
        "basePriceNum": 1.52,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "6.0 Acres",
        "towers": "Multi-Tower Enclave",
        "totalUnits": "710 Units",
        "possession": "October 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1ehOnibwHRXA5HxwFH1GQyzXptZdzwiZN",
        "brochureUrl": "https://drive.google.com/file/d/1VPXkCy1_NDEw7Mg32kaNsh5pFqCNnBqn/view",
        "brochures": (() => {
            const files = [{"id": "1VPXkCy1_NDEw7Mg32kaNsh5pFqCNnBqn", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Mizu & Ki is a nature-focused residential development offering 3 BHK high-rise homes designed with biophilic elements and immediate access to Bagalur Aerospace Park.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1ehOnibwHRXA5HxwFH1GQyzXptZdzwiZN", "1WBscV8Sg2MFP3bRVEWgWYPQ15QKbC8us", "1PGBSpB0RZaFOCtPoFIaycIxWo-I_sPwt", "1fkfqX3AYNA4CCzDF34SR5xPCgNR3O9qn", "1cyjxeW4ylNXfQqheCE-vbz0mxkJTfbg0", "158BsmgH2Gy9xDpoKZRzYT3a1rEGlx5qB", "10z1DzUln6Cw5rU23BVaI9ibKKpbuiYwX", "1sXWgkpDN56XjsA9Ws1MQYR_FFesDbNuL", "1yay7u_-Wdyt4gTmClO2JQsOw-M1QN2b5", "1HrVfIpucKPpqLwiTLkvYbBagQhBxyz4X", "15wwaHT1V6N7QCQ0gvVqyDfK5btlwrs9A", "1_DkfBRPAVY3NiYQ-DUdmKWjRFAnYTH7C", "1TD84UKWz_huaGp4LHcVzjdJrLKmXjwi4"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,110 Sq.Ft.",
                "superBuilt": "1,550 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,52,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,300 Sq.Ft.",
                "superBuilt": "1,810 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,88,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Aerospace Park",
                        "dist": "0.6 km",
                        "time": "2 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "15.0 km",
                        "time": "20 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.142000,77.675500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.142000,77.675500",
        "amenities": [
            {
                "name": "Signature Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Nature Trails",
                "icon": "fa-tree"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 20,
        "title": "Assetz Miru & Miyo",
        "subtitle": "Luxury 3 BHK Residences in Yelahanka",
        "locationKey": "yelahanka-bangalore",
        "locationName": "Yelahanka, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.1,
        "lng": 77.596,
        "reraId": "PRM/KA/RERA/1251/309/PR/220526/007920",
        "priceDisplay": "₹1.96 Cr Onwards",
        "basePriceNum": 1.96,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "4.5 Acres",
        "towers": "Multi-Tower Enclave",
        "totalUnits": "310 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1WYEY8NCi2HCTBCRr7VpTzrNr-HL9YUPf",
        "brochureUrl": "https://drive.google.com/file/d/1NWf0SBeQ1U8CavvycBUm0medGWIoCekW/view",
        "brochures": (() => {
            const files = [{"id": "1NWf0SBeQ1U8CavvycBUm0medGWIoCekW", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Miru & Miyo offers elegant 3 BHK luxury residences in Yelahanka, blending contemporary styling with extensive green open spaces and easy airport access.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1WYEY8NCi2HCTBCRr7VpTzrNr-HL9YUPf", "1UqEGAybjoeKsDR-Km4QVR8JAgRqBzmr5", "1LEY25pORV5-T8iV3WnGqtIWBWMhnt4_I", "137eeaP20PNLsvlEC3LUEqtLqU94aDkjD", "1F3H5q9w6bi9yDrPk5pa1roQ-XBViXIV9", "1IaN5SSRnwX-QzVIcHovPyvX7-7zR6VWn"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,220 Sq.Ft.",
                "superBuilt": "1,680 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,96,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,380 Sq.Ft.",
                "superBuilt": "1,920 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,25,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Manyata Tech Park",
                        "dist": "12.0 km",
                        "time": "25 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "20.0 km",
                        "time": "25 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.100000,77.596000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.100000,77.596000",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Play Area",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 21,
        "title": "Assetz Muse & Maison",
        "subtitle": "Luxury 3 BHK Apartments off Hosa Road",
        "locationKey": "hosa-road-sarjapur-bangalore",
        "locationName": "Off Hosa Road, South-East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.903,
        "lng": 77.668,
        "reraId": "PRM/KA/RERA/1251/310/PR/040526/008618",
        "priceDisplay": "₹2.06 Cr Onwards",
        "basePriceNum": 2.06,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "2 Acres",
        "towers": "Multi-Block Enclave",
        "totalUnits": "128 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1RU-AOWRha0I-AzEVMQ89EBxQ9g3a7eU5",
        "brochureUrl": "https://drive.google.com/file/d/10tJfRXee7zcJkpMrZB7ne0MXQf8eA6rw/view",
        "brochures": (() => {
            const files = [{"id": "10tJfRXee7zcJkpMrZB7ne0MXQf8eA6rw", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Muse & Maison features boutique 3 BHK luxury residences off Hosa Road, blending urban architecture with sustainable green landscapes and premier amenities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1RU-AOWRha0I-AzEVMQ89EBxQ9g3a7eU5", "1xEj34FSvx0WpS-vmNjvj7Br8_otU48Mx", "1OSuk-3nrPD-bfReKsUzEIhdrW1OQuMwa", "1ygmX5_XHNDSohzoLDHU-qGpEXy6sF_SL", "1kx-2-CglJTAElvi5mZP8oaWYHcDO85Fl", "1n4yBTN9pfb-EIik6YuADuwZfGW2mkj0p", "1WlhaVfG1ixGxPvgryof7EeolHxPiAZkq", "1QKU0H23l4rXxmlO_jKuBxR7P-gSCwJPJ", "1NikTaXbLvyJgcBPNztNvdJJCi-bouEmZ", "1P8K2fPjiBkUh9D75P1ibS2e-PP_Cu4B8", "1cwHeqMkhqFUugm0Yn1KPsateBBhUaF5K", "1DVFelTPnFcmJfdPDHRJr4uZ_ve9XrJv_", "1cBpfJbij1exiBEkorGdbnWI_shuZfLMb", "1dVvPGJYDM9f4a44pGgpWbb8NKTBJGRZr"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Apartment",
                "carpet": "1,320 Sq.Ft.",
                "superBuilt": "1,877 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,06,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,390 Sq.Ft.",
                "superBuilt": "1,970 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,30,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Ecospace Tech Park ORR",
                        "dist": "5.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Total Mall Sarjapur Road",
                        "dist": "3.5 km",
                        "time": "9 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "47.0 km",
                        "time": "65 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.903000,77.668000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.903000,77.668000",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Yoga Lawn",
                "icon": "fa-om"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 22,
        "title": "Assetz Mizumi Reserve",
        "subtitle": "Luxury 3 & 4 BHK Apartments off Kudlu / HSR Extension",
        "locationKey": "kudlu-hsr-extension-bangalore",
        "locationName": "Kudlu, Off HSR Extension, South-East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9012,
        "lng": 77.653,
        "reraId": "PRM/KA/RERA/1251/310/PR/040226/008450",
        "priceDisplay": "₹2.57 Cr Onwards",
        "basePriceNum": 2.57,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "25 Acres",
        "towers": "Multi-Tower Master Township",
        "totalUnits": "704 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1wsFGXbH8HiQI5ttjSV2EF3NZe9Oxn0vY",
        "brochureUrl": "https://drive.google.com/file/d/1MdUc4EOG8XxCVJi-iqU41p0DFFoAFqCs/view",
        "brochures": (() => {
            const files = [{"id": "1MdUc4EOG8XxCVJi-iqU41p0DFFoAFqCs", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Mizumi Reserve is an expansive luxury enclave off HSR Layout Extension offering high-end 3 and 4 BHK residences with sprawling green infrastructure.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1wsFGXbH8HiQI5ttjSV2EF3NZe9Oxn0vY", "17Xq6CBbb3xPL6HXwcLGZuuBdGq3_DmK-", "1YnxVAF89iKzfDexQsaAmQ8Diew6B2ndz", "1loJY5kXbQTtgXa0vGS-I9ma2EfOqojaj", "1JL_MxqkTsea1_SKc52jnkrd_QNDXvoZu", "1OJ_bDMhGvFfTJCIywpwnGMIzrCr__rmj", "1sQ_ia4j7-uUwjsjtsFbZeEDX5LyURYqC", "1ciGaD8eNRSPA4JGOxbxyy61KRj9Uilp3", "19be6M2EHa6oIjVCXHmo8Xd8BOyZ5uZ_T", "1wgLozifPrbNCBrtYTu42lslaojIukN0K", "1srEJG0EdUpeVnfqKSAT35iRhvjxVCtRP", "15KsbRxPwS5M0U0WHvXNqWAPTLr_xLSEm", "1Qof6bPYpHQ4pONh5_vcdTgRuxK2lbwrP", "1PDL8uCJ0Nq0lri16NvRCQ2OF3AlwKaa1"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,350 Sq.Ft.",
                "superBuilt": "1,901 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,57,00,000"
            },
            {
                "typ": "4 BHK Grande Suite",
                "carpet": "1,750 Sq.Ft.",
                "superBuilt": "2,476 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,45,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 1",
                        "dist": "5.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "HSR Layout Hub",
                        "dist": "2.5 km",
                        "time": "7 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "46.0 km",
                        "time": "60 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.901200,77.653000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.901200,77.653000",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Resort Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Jogging Track",
                "icon": "fa-running"
            },
            {
                "name": "Gated Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 23,
        "title": "Assetz Melodies of Life (Apartments)",
        "subtitle": "Premium Luxury 3 BHK Apartments off Hosa Road",
        "locationKey": "hosa-road-sarjapur-bangalore",
        "locationName": "Off Hosa Road, Sarjapur Road Corridor, South-East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.905,
        "lng": 77.67,
        "reraId": "PRM/KA/RERA/1251/310/PR/061225/008321",
        "priceDisplay": "₹3.07 Cr Onwards",
        "basePriceNum": 3.07,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3 Acres",
        "towers": "Multi-Block Complex",
        "totalUnits": "204 Units",
        "possession": "August 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1leODixOsHfal5v9GdIUVpSHxyIJwjUQF",
        "brochureUrl": "https://drive.google.com/file/d/1rL2Y3DcIghU3aJIeKddDp_eLHUJ3PlzB/view",
        "brochures": (() => {
            const files = [{"id": "1rL2Y3DcIghU3aJIeKddDp_eLHUJ3PlzB", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Melodies of Life Apartment development offers premium 3 BHK high-rise residences close to HSR and Sarjapur Road with state-of-the-art recreational zones.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1leODixOsHfal5v9GdIUVpSHxyIJwjUQF", "19b6nUMu1eVrE7W_kTR5o6-Dhfc7eaIOy", "1yTX8bKbGbpU9C6QmJx4mrXEJfB3cbsyB", "1geX9VYYrOENFbfx1JED860u15Lgs8bWJ", "13HWa_6GM86wSIC4FZ44Sv0PQtSLB-X3k", "18pWesuRWW1ePviWlpxeZmm6pXU5bwIUk", "1C0pMSjDvBVeByoxeq5xp9mu-IyNSwBwk", "1GKqNHlaA-1Nv-mHf234Jy4LL5_PyL6FE"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,280 Sq.Ft.",
                "superBuilt": "1,827 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,38,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,300 Sq.Ft.",
                "superBuilt": "1,853 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,55,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "RMZ Ecoworld ORR",
                        "dist": "5.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Silk Board Junction",
                        "dist": "6.5 km",
                        "time": "16 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "47.0 km",
                        "time": "65 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.905000,77.670000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.905000,77.670000",
        "amenities": [
            {
                "name": "Signature Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Jogging Track",
                "icon": "fa-running"
            },
            {
                "name": "Gated Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 24,
        "title": "Assetz Meru & Meadow",
        "subtitle": "Luxury 3 BHK Apartments on Kanakapura Road",
        "locationKey": "kanakapura-road-bangalore",
        "locationName": "Kanakapura Road, South Bengaluru",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.85,
        "lng": 77.545,
        "reraId": "PRM/KA/RERA/1251/310/PR/130625/007828",
        "priceDisplay": "₹2.74 Cr Onwards",
        "basePriceNum": 2.74,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "5 Acres",
        "towers": "Multi-Tower Enclave",
        "totalUnits": "520 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/162zlRQtODcz0zaCgKb-7glDp11jAwcV1",
        "brochureUrl": "https://drive.google.com/file/d/1AVR-6zb-9I8czLwFrqtD3Z_jIspn-96x/view",
        "brochures": (() => {
            const files = [{"id": "1AVR-6zb-9I8czLwFrqtD3Z_jIspn-96x", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Meru & Meadow is an elite residential enclave on Kanakapura Road offering luxurious 3 BHK residences with seamless Green Line Metro access.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["162zlRQtODcz0zaCgKb-7glDp11jAwcV1", "1OFgLi9ciLR9Gge93whMJ5rAWCqHJPsel", "1thGYf6bLhi-hXV8Ka0-kiowBtmSNuVKA", "1Jarw876O6H5uYx2GOtWy7GU6W7_ut5pZ", "1k_jnv-ZhNkikUGIj5qhU5vBpmWgpZj8_", "1U3oeiK2mbZc8_3KqcOub6dvFg-NyF2Sf", "1CDa_Fnyho7VlRK0Mx1ZomcP95tBvDQ72", "1CMBzrj6WPigDUn-MQ2D3npQuXOOYGrL6", "1TO3oyfniQVnfN0L-ZzU6n03IfDXkmGOZ", "1xAXzOsOP7G9955ruFNazXpjxZCUMgs4t", "13PLxLSDNUXxtV8VOa0GTr4OIQ0VJPsxc", "1btZCZzzaPLFfP3XNoV-XaepKn1o1XCpu", "1AvmdEFAeD0bTTX8qeT3mpKEULPZDNULV", "119VDsjAPKDM7k9XAvSxEldxYjYcxYjFG", "1XC7KQP8_N_-NBmP4ChzkC6sR2-45hwc9", "1dTwxzO6z0DrTIfMfI6O4emFiMMcL34vC"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,320 Sq.Ft.",
                "superBuilt": "1,891 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,74,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,480 Sq.Ft.",
                "superBuilt": "2,111 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,10,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Green Line Metro Station",
                        "dist": "1.5 km",
                        "time": "4 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Forum South Bangalore Mall",
                        "dist": "4.0 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "48.0 km",
                        "time": "65 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.850000,77.545000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.850000,77.545000",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Tennis Court",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 25,
        "title": "Assetz Trees & Tandem",
        "subtitle": "Luxury 3 BHK Residences in Gattahalli, Sarjapur",
        "locationKey": "gattahalli-sarjapur-bangalore",
        "locationName": "Gattahalli, Off Sarjapur Road, South-East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.875,
        "lng": 77.712,
        "reraId": "PRM/KA/RERA/1251/308/PR/280325/007636",
        "priceDisplay": "₹2.26 Cr Onwards",
        "basePriceNum": 2.26,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "7 Acres",
        "towers": "Multi-Block Complex",
        "totalUnits": "290 Units",
        "possession": "August 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1W8BojmdnlVySf3ZU6F3hIQwyNAikTYWo",
        "brochureUrl": "https://drive.google.com/file/d/1teBDSdkyFkXSTKXmqQ38D42wl5gRFw8g/view",
        "brochures": (() => {
            const files = [{"id": "1teBDSdkyFkXSTKXmqQ38D42wl5gRFw8g", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Trees & Tandem is an eco-conscious residential development in Gattahalli off Sarjapur Road offering spacious 3 BHK luxury homes surrounded by green canopies.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1W8BojmdnlVySf3ZU6F3hIQwyNAikTYWo", "1ZtNo6mRte1PwDBklMQ5G5forudyp_bW9", "1LX08VZkM1ydppz2k36pzXuK0fcq89Il_", "1lCMKxvxw3bhNElpzIUyRdfUcAgzeZDYp", "1y8izrPu6yNLd6OD0O-URLrqB-RrkyYb-", "11Sr3IHsvgPr4w3GvnOtWVYeCWL04kRMt", "1D3Tc9CkhA9rwBss0EAT4DFovD0Cec6_D", "1EpZB8Ab7BQJkw9CShFIYT-gCxr-zTKJo", "1DRH3NPehsuoY2gkGxgeglHXU_5dXfD72", "1-Qt1CbmLLTlj3mOlUWItzJkazFMpaFbh", "1TnBWmv6bO1tvWNDSqTvTERLZnQMvyCjo", "1daQu8FDqNZj1m5ShmsUHKk7YecUrgziM", "1bidKtS4Yg_7UvIsBvM5wPehBZwYDSi4T", "1W5oSW-K4M2rqkNH_FPYQtB0dZh4F6Cuk", "1IHOijbz3x7eL08V1Kqjjs8GH1M2-8XSP", "1eGqEBqHTaQW9Dz_ut8pPDNtr96OwU_FP", "1Scrbu36lucEizTpeMcDx4LePsf1fHz3U"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Comfort",
                "carpet": "1,300 Sq.Ft.",
                "superBuilt": "1,885 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,26,00,000"
            },
            {
                "typ": "3 BHK Grande",
                "carpet": "1,480 Sq.Ft.",
                "superBuilt": "2,142 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,60,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "RGA Tech Park Sarjapur Road",
                        "dist": "4.0 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "Inventure Academy",
                        "dist": "2.5 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "49.0 km",
                        "time": "65 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.875000,77.712000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.875000,77.712000",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Jogging Tracks",
                "icon": "fa-running"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 26,
        "title": "Assetz Ren & Rei",
        "subtitle": "Boutique Luxury 3 BHK Residences in Gattahalli",
        "locationKey": "gattahalli-sarjapur-road-bangalore",
        "locationName": "Gattahalli, Off Hosa Road, South-East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.872,
        "lng": 77.715,
        "reraId": "PRM/KA/RERA/1251/446/PR/130225/007501",
        "priceDisplay": "₹2.07 Cr Onwards",
        "basePriceNum": 2.07,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.79 Acres",
        "towers": "2 Towers (B + G + 13 Floors)",
        "totalUnits": "240 Units",
        "possession": "September 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1LanIcNnPkpXQSyCx3w9_re2z91b7Ezjx",
        "brochureUrl": "https://drive.google.com/file/d/1TuSH0qY-ZeHCGU1EV4Ov6uw0E3aRZV0w/view",
        "brochures": (() => {
            const files = [{"id": "1TuSH0qY-ZeHCGU1EV4Ov6uw0E3aRZV0w", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Ren & Rei is a contemporary residential community in Gattahalli offering 3 BHK luxury homes with clean architectural layouts and smooth IT corridor connectivity.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1LanIcNnPkpXQSyCx3w9_re2z91b7Ezjx", "1BZvwY0_bloLcY4sCb76W-ViY29pJpvtJ", "1_LZzL6ySDIIooeWt-1bMqO7ziDDbRSPD", "1e5wRpOWdk5Yw-zitEotuNawOpqKKHdUh", "1HCq1PD5eWcYz5QAVhLRXPd-cgLY7jFb3", "1tRsfVJ-SOhgzIpzWenIOTRdj7DMxOYTv", "1epD9lRYdDKW9BRP_RWn9TD__ONtTcqH5", "1-bqoFkTHtIQO1btW7iEo53dyj8IBSELO", "11RKSqm2XCOXa4bhYnGbZKM83MhYVshJR", "1miFFGpOEmXzbj2e8JA41nM05ULkzkmC4", "1NEyvBhLfh7sla7EVJR2XyKXLmWnN-TPg", "1u69EHT5vjYVVYMUKSlYXdAli0fORMtlH", "1s3eUgEA2q5XBsmxFiCao3gsGmiziynFR", "17Bui7gNQt6VJCgtGD-lJFcx8fNt7c5zX"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Standard",
                "carpet": "1,180 Sq.Ft.",
                "superBuilt": "1,670 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,07,00,000"
            },
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,520 Sq.Ft.",
                "superBuilt": "2,168 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,45,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "RGA Tech Park",
                        "dist": "4.2 km",
                        "time": "11 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "Oakridge International School",
                        "dist": "4.0 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "50.0 km",
                        "time": "65 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.872000,77.715000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.872000,77.715000",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Yoga Lawn",
                "icon": "fa-om"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 27,
        "title": "Assetz 22 & Crest",
        "subtitle": "Premium High-Rise Residences in Yeshwanthpur",
        "locationKey": "yeshwanthpur-bangalore",
        "locationName": "Off Chord Road, Yeshwanthpur, West Bengaluru",
        "bangaloreZone": "bangalore-north-west",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.028,
        "lng": 77.554,
        "reraId": "TOR/PRM/KA/RERA/1251/309/PR/220802/000219",
        "priceDisplay": "₹2.58 Cr Onwards",
        "basePriceNum": 2.58,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.8 Acres",
        "towers": "2 Towers (G + 28 Floors)",
        "totalUnits": "240 Units",
        "possession": "December 2026",
        "heroImage": "https://lh3.googleusercontent.com/d/1u2RtugqVhE95iJZGCNhePbLCQWaf3CPQ",
        "brochureUrl": "https://drive.google.com/file/d/1A2VWEBBhATXksjWDdCRQ5A5tTxaGtb_e/view",
        "brochures": (() => {
            const files = [{"id": "1A2VWEBBhATXksjWDdCRQ5A5tTxaGtb_e", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz 22 & Crest combines central West Bengaluru convenience in Yeshwanthpur with premium high-rise architecture and luxury 3 BHK layouts.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1u2RtugqVhE95iJZGCNhePbLCQWaf3CPQ", "1-vh7ap8M-nm5HJeMFhHHBQXwxbq7M1QO", "1XSOMuKn3LvWeubccm9S84Dcq2obxww1O", "1LWr9KGdWoPvD8hQtVFtu9RZ12LzDw2fH", "1-eZf8hUHLzOMTLDAB9Nf14c9TyBJAJT1", "16b5wGlz3ne7Bk0nN8-PUVAtrynp-FG-z"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,080 Sq.Ft.",
                "superBuilt": "1,518 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,58,00,000"
            },
            {
                "typ": "4 BHK Penthouse",
                "carpet": "1,380 Sq.Ft.",
                "superBuilt": "1,931 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,45,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "World Trade Center Brigade Gateway",
                        "dist": "2.0 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Yeshwanthpur Railway Station & Metro",
                        "dist": "1.5 km",
                        "time": "4 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "32.0 km",
                        "time": "38 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.028000,77.554000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.028000,77.554000",
        "amenities": [
            {
                "name": "Sky Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Temperature-Controlled Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Squash Court",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 28,
        "title": "Assetz Melodies of Life (Plotted Development)",
        "subtitle": "Premium Plotted Township off Hosa Road / Sarjapur",
        "locationKey": "hosa-road-sarjapur-bangalore",
        "locationName": "Off Hosa Road, Sarjapur Corridor, South-East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "plot",
        "typeLabel": "Plotted Residential Development",
        "lat": 12.9055,
        "lng": 77.6705,
        "reraId": "PRM/KA/RERA/1251/310/PR/040226/008392",
        "priceDisplay": "₹1.71 Cr Onwards",
        "basePriceNum": 1.71,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "12 Acres",
        "towers": "Master Layout",
        "totalUnits": "180 Plots",
        "possession": "December 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1leODixOsHfal5v9GdIUVpSHxyIJwjUQF",
        "brochureUrl": "https://drive.google.com/file/d/1rL2Y3DcIghU3aJIeKddDp_eLHUJ3PlzB/view",
        "brochures": (() => {
            const files = [{"id": "1rL2Y3DcIghU3aJIeKddDp_eLHUJ3PlzB", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Melodies of Life Plotted enclave by Assetz provides premium villa plots off Hosa Road with grand entrance plazas, landscaped parks, and underground utility infrastructure.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1leODixOsHfal5v9GdIUVpSHxyIJwjUQF", "19b6nUMu1eVrE7W_kTR5o6-Dhfc7eaIOy", "1yTX8bKbGbpU9C6QmJx4mrXEJfB3cbsyB", "1geX9VYYrOENFbfx1JED860u15Lgs8bWJ", "13HWa_6GM86wSIC4FZ44Sv0PQtSLB-X3k", "18pWesuRWW1ePviWlpxeZmm6pXU5bwIUk", "1C0pMSjDvBVeByoxeq5xp9mu-IyNSwBwk", "1GKqNHlaA-1Nv-mHf234Jy4LL5_PyL6FE"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Villa Plot 30x40",
                "carpet": "1,200 Sq.Ft.",
                "superBuilt": "1,200 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 98,00,000"
            },
            {
                "typ": "Villa Plot 30x50",
                "carpet": "1,500 Sq.Ft.",
                "superBuilt": "1,500 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 1,22,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 1",
                        "dist": "5.5 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Silk Board Junction",
                        "dist": "6.0 km",
                        "time": "14 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "47.0 km",
                        "time": "65 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.905500,77.670500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.905500,77.670500",
        "amenities": [
            {
                "name": "Plotted Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Landscaped Parks",
                "icon": "fa-tree"
            },
            {
                "name": "Paved Jogging Tracks",
                "icon": "fa-running"
            },
            {
                "name": "Underground Utilities",
                "icon": "fa-bolt"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 29,
        "title": "Assetz Sora & Saki",
        "subtitle": "Uber-Luxury 3 & 4 BHK Apartments in Bagalur Aerospace",
        "locationKey": "bagalur-aerospace-park-bangalore",
        "locationName": "KIADB Hardware & IT Park, Bagalur, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.138,
        "lng": 77.671,
        "reraId": "PRM/KA/RERA/1251/309/PR/060324/006692",
        "priceDisplay": "₹2.04 Cr Onwards",
        "basePriceNum": 2.04,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "5.8 Acres",
        "towers": "Multi-Tower Enclave",
        "totalUnits": "358 Units",
        "possession": "November 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1KlyG6BLL5hL35KXVtjLtmu6Q6AN51dqq",
        "brochureUrl": "https://drive.google.com/file/d/1N1tlOrizjYlpqQnNVm042KUmdpo0FIgI/view",
        "brochures": (() => {
            const files = [{"id": "1N1tlOrizjYlpqQnNVm042KUmdpo0FIgI", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Sora & Saki is an eco-luxury residential enclave in Bagalur near KIADB Aerospace Park providing modern 3 and 4 BHK configuration apartments.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1KlyG6BLL5hL35KXVtjLtmu6Q6AN51dqq", "13pOjmj6k-Yd8a4-UPLDItOv-w0V0r8Sw", "1H1etpkTviGDB2mbl6CuMWalTQWg-Or6Y", "195uNZIwRIBuTj1iW0vYjW4JUAr5Aavx-", "1q4LG3Qgb7tSeOA3EzLud-TrJDsn0k23_", "1OQNGD5wTHVnBm12OtjznSHylXbcCajCB", "1fTU_Wq0TxAL85gYOK9ULg6fZVd2905Ln", "149Ei4WX26e5dtshUtOaXo3g0pLslJ6nj", "1TYdRvOW6utwBPQmic7R7cgiLih55RTZs", "1KECiY-TXFP4KoD9TpYl-Mxtv22hXGyXs", "1DYZfC6MY-h9huplRdx7iYRLAtHQDOwR3", "1hhpXdWYUUGA3f8iqfdxV79KZKiaKLhM0", "16H_KMmydxvg7ZPShySTg0SSuaxklJx3-", "1x0ixrwM7q2FLLUudzu1Qq5iQXAhGOqPx", "14isYh4N1_54JzX0FjJvnisyqxi3idqnD", "1TBnPdmCKzjDUsfGZXY3k2Rghbe0JCsdJ", "1hHhVhYC7QJKR6SYXbyoRYLSWP6bbpWDC", "1jEJ_0lpKbb50ardrKm5Vv_dKkLQfFo4s", "1IFOa-fWpa1RPFVVfMKaPDynNQ3mnjvJb", "1WA18GTiXG4LoW5WxmKYhsu2YKRuFjOe5", "1VKxWN0CY87s07jhGUzIYCBuQ-PxQQhaI", "184_cWwr0MzEHA4-jgkyjXFyFoSqdet8A", "17KsoT_n5am6xlc4H1t0Hizjah91YUHW5", "1Zo-ConWFnAtzj5P7bViWaBmos_RzDvRf", "1V7npGTHKnI5ZWqFgWm8BrDJ1W6NOyMR5", "1jU7sfBVppydDeL_avTs91WveS2QlFpht"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,210 Sq.Ft.",
                "superBuilt": "1,690 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,04,00,000"
            },
            {
                "typ": "4 BHK Grande Suite",
                "carpet": "1,650 Sq.Ft.",
                "superBuilt": "2,310 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,10,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Aerospace Park",
                        "dist": "0.8 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "Canadian International School",
                        "dist": "11.5 km",
                        "time": "19 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "14.5 km",
                        "time": "18 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.138000,77.671000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.138000,77.671000",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Resort Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Jogging Track",
                "icon": "fa-running"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 30,
        "title": "Assetz 66 & Shibui",
        "subtitle": "Luxury Signature Residences on Whitefield Main Road",
        "locationKey": "whitefield-main-road-bangalore",
        "locationName": "Whitefield Main Road, East Bengaluru",
        "bangaloreZone": "bangalore-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9698,
        "lng": 77.7499,
        "reraId": "PRM/KA/RERA/1251/446/PR/300124/006601",
        "priceDisplay": "₹4.26 Cr Onwards",
        "basePriceNum": 4.26,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "2 Acres",
        "towers": "Single Tower Enclave",
        "totalUnits": "96 Units",
        "possession": "June 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/15YZOs05EO5afhzM8zwsemQLmhOstCH-J",
        "brochureUrl": "https://drive.google.com/file/d/1Wcfmvev5tB_6Ocsop3o61ilkuVUIlP75/view",
        "brochures": (() => {
            const files = [{"id": "1Wcfmvev5tB_6Ocsop3o61ilkuVUIlP75", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz 66 & Shibui is an ultra-exclusive boutique luxury residence located on Whitefield Main Road implementing Japanese Shibui design principles.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["15YZOs05EO5afhzM8zwsemQLmhOstCH-J", "15gSD3nvUcrb2ZZzFRyrioErG6op2o3I4", "18KrurZztYZ5siCTPmjphshMjWVY2Bvo3", "1KHYlxt12G3Je7lHgb1gf3XK-k2fE_LQA", "1MpouaMaUcenz9hmFpZgtUmgeFgzTeYn_", "1iVqH9co0hs4NFurbL7uQs9LAtohHI67f"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 & 4 BHK Signature",
                "carpet": "1,550 Sq.Ft.",
                "superBuilt": "2,154 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 4,26,00,000"
            },
            {
                "typ": "4 BHK Penthouse",
                "carpet": "2,180 Sq.Ft.",
                "superBuilt": "3,044 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 5,50,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Tech Park Whitefield",
                        "dist": "2.0 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Whitefield Metro Station",
                        "dist": "2.5 km",
                        "time": "7 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "38.0 km",
                        "time": "45 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.969800,77.749900&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.969800,77.749900",
        "amenities": [
            {
                "name": "Boutique Lounge",
                "icon": "fa-building"
            },
            {
                "name": "Rooftop Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Studio",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Zen Courtyard",
                "icon": "fa-tree"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 31,
        "title": "Assetz Promise of Spring",
        "subtitle": "Eco-Luxury Plotted Development in Devanahalli",
        "locationKey": "devanahalli-north-bangalore",
        "locationName": "Off Airport Corridor, Devanahalli, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "plot",
        "typeLabel": "Plotted Residential Development",
        "lat": 13.23,
        "lng": 77.705,
        "reraId": "PRM/KA/RERA/1250/303/PR/150224/006620",
        "priceDisplay": "₹1.26 Cr Onwards",
        "basePriceNum": 1.26,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "23 Acres",
        "towers": "Master Layout",
        "totalUnits": "320 Plots",
        "possession": "December 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1jNU36EDziUYMU1R83ZRJnGZT_74G-BWO",
        "brochureUrl": "https://drive.google.com/file/d/13GlrIvs7OhBIVqr3656rQMsZje6D8ZjP/view",
        "brochures": (() => {
            const files = [{"id": "13GlrIvs7OhBIVqr3656rQMsZje6D8ZjP", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Promise of Spring is an eco-centric luxury plotted township in Devanahalli featuring themed floral gardens, private tree groves, and modern clubhouse infrastructure.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1jNU36EDziUYMU1R83ZRJnGZT_74G-BWO", "1d4zc-S_O_cLNcGNid6sJ9O67gl9c45DL", "1kxZVEv2lp1qW-MIObExjwtiLpcoKFZt3", "1kCCZ2f7VQP0TmM90pAKLSUsfNOudx42J", "14WRLjhcSPiaDIVwTF4Daml9dz_i3yqBL", "1NF1S6k7spK5cv3vXpmecB_L_FW5mPubu", "1rRC0AV-M4XyVjiyl-_AgQsk0cUpNPoug", "1eHEaupXEmSsZUWDfTURAAPsCVERsLttX", "1xrg6FW8A-4j85CeuYaJ2yHLL6oKVgCgj"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Plot 1,200 Sq.Ft.",
                "carpet": "1,200 Sq.Ft.",
                "superBuilt": "1,200 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 85,00,000"
            },
            {
                "typ": "Plot 1,500 Sq.Ft.",
                "carpet": "1,500 Sq.Ft.",
                "superBuilt": "1,500 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 1,06,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "12.0 km",
                        "time": "15 mins"
                    },
                    {
                        "name": "Devanahalli Railway Station",
                        "dist": "4.0 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB IT & Aerospace Park",
                        "dist": "10.0 km",
                        "time": "14 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.230000,77.705000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.230000,77.705000",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Botanical & Floral Parks",
                "icon": "fa-tree"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Sports Courts",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 32,
        "title": "Assetz Canvas & Cove",
        "subtitle": "Luxury 3 & 4 BHK Apartments off Hosur Road, Begur",
        "locationKey": "begur-hosur-road-bangalore",
        "locationName": "Begur, Off Hosur Main Road, South Bengaluru",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.865,
        "lng": 77.63,
        "reraId": "PRM/KA/RERA/1251/310/PR/251023/006347",
        "priceDisplay": "₹1.75 Cr Onwards",
        "basePriceNum": 1.75,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "17 Acres",
        "towers": "Multi-Tower Enclave",
        "totalUnits": "1,200+ Units",
        "possession": "December 2028",
        "heroImage": "https://lh3.googleusercontent.com/d/16ZQVvUbuwZGpC9_WeHsMQFRsoy7wkA_w",
        "brochureUrl": "https://drive.google.com/file/d/1N--tMg3aLQ24ffmjJ-9Hgl6dh4kxtVMP/view",
        "brochures": (() => {
            const files = [{"id": "1N--tMg3aLQ24ffmjJ-9Hgl6dh4kxtVMP", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Canvas & Cove is an art-inspired residential community off Hosur Road in Begur offering 3 and 4 BHK homes set amidst open green lawns.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["16ZQVvUbuwZGpC9_WeHsMQFRsoy7wkA_w", "128EInFkPwPnI12ifCXt9aG6emxpj9WMr", "1rYP3NHzUuudsistxs5naTBlp5vTYktmP", "1ogXg5LUwclWXbDyAs9lo9BkF3FRtop1i", "16_-syT9vk4hbvUOVic2UeV-tn77w2yBo", "1C3LBftBMTXPd1H-sVL7SJ3Y1Vktl1Ao4", "1oxICvlu_pgMwUvL1A7_v0eukl-cWXthv", "1WXblSrEbrQnWLdl1vVMSKeBcAwJBRrq-", "1fkUhHP9WNxuA1u5Lpup9r93iG1fxlqAM", "1GxsAyToer5mJCrTt4k1gehk-J6XMUmHC", "1tBe5p45uiDVnYqKZjluzHAJUJ1qJ7dba", "1Cgh8otQYH6m9QPnM5DPBy-J8qG3yYDzi"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Apartment",
                "carpet": "1,100 Sq.Ft.",
                "superBuilt": "1,500 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,58,00,000"
            },
            {
                "typ": "3.5 BHK Grande",
                "carpet": "1,350 Sq.Ft.",
                "superBuilt": "1,850 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,95,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 1",
                        "dist": "6.0 km",
                        "time": "14 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Yellow Line Metro Station",
                        "dist": "2.5 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "44.0 km",
                        "time": "55 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.865000,77.630000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.865000,77.630000",
        "amenities": [
            {
                "name": "Art Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 33,
        "title": "Assetz Soho & Sky",
        "subtitle": "Luxury Apartments near Hebbal Jakkur",
        "locationKey": "jakkur-hebbal-bangalore",
        "locationName": "Jakkur Main Road, Hebbal, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.085,
        "lng": 77.6,
        "reraId": "PRM/KA/RERA/1251/309/PR/200524/006910",
        "priceDisplay": "₹2.62 Cr Onwards",
        "basePriceNum": 2.62,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "4.5 Acres",
        "towers": "5 Towers",
        "totalUnits": "234 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1axtjfIYQVVsupfrsfHjkq6Czpo3erHHQ",
        "brochureUrl": "https://drive.google.com/file/d/1Un3CNZmcRMr2FFC8y1x0Pkdq9jQfkaVW/view",
        "brochures": (() => {
            const files = [{"id": "1Un3CNZmcRMr2FFC8y1x0Pkdq9jQfkaVW", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz Soho & Sky is a vibrant residential enclave near Jakkur-Hebbal offering plush 3 & 4 BHK luxury apartments with New York-inspired architectural aesthetics.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1axtjfIYQVVsupfrsfHjkq6Czpo3erHHQ", "1wsU-InN99kQxl2PNAZKsOFhByyOqYO6c", "1hXxSiq9ch_hlYZE4vy2SYAPeXdC-EdJl", "1hWXg0HVW31NirgsEYteihKxTBYxnlg6C", "1EFFpR85USO7wiaMHaxD4JscUzMq-N0kD", "1FiMSoQcjnwJElL4jRDbxXwjxI4LSMdWv"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,120 Sq.Ft.",
                "superBuilt": "1,505 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,58,00,000"
            },
            {
                "typ": "4 BHK Sky Suite",
                "carpet": "1,720 Sq.Ft.",
                "superBuilt": "2,333 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,40,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Manyata Tech Park",
                        "dist": "7.0 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Esteem Mall Hebbal",
                        "dist": "5.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "26.0 km",
                        "time": "30 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.085000,77.600000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.085000,77.600000",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Landscaped Park",
                "icon": "fa-tree"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 34,
        "title": "Assetz 18 & Oak",
        "subtitle": "Luxury Golf-Facing Villas & Plots in Sevaganahalli",
        "locationKey": "sevaganahalli-sarjapur-bangalore",
        "locationName": "Sevaganahalli, Off Sarjapur Road, East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "villa",
        "typeLabel": "Luxury Villa & Golf Community Plots",
        "lat": 12.835,
        "lng": 77.772,
        "reraId": "PRM/KA/RERA/1251/308/PR/190822/005168",
        "priceDisplay": "₹2.62 Cr Onwards",
        "basePriceNum": 2.62,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "177 Acres",
        "towers": "Golf Township Layout",
        "totalUnits": "150 Units",
        "possession": "December 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1jshITxVAGQpXMjZCCv-4GK6XRpZnY9ke",
        "brochureUrl": "https://drive.google.com/file/d/1tcQM-_Ip9VI6_e0hG1jnYYNQzMOtIucE/view",
        "brochures": (() => {
            const files = [{"id": "1tcQM-_Ip9VI6_e0hG1jnYYNQzMOtIucE", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Assetz 18 & Oak is an exclusive 177-acre golf-themed luxury villa community off Sarjapur Road offering scenic views of a private golf course and nature trails.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1jshITxVAGQpXMjZCCv-4GK6XRpZnY9ke", "1_SwR1FdYwhXm1dczJTrqL1q61UHI7PrY", "1Q8g2LLLKNOm27E_Sct5sHaFl-R9mex37", "1Kqixylee_B7sCGITRQXRk6dgSst2n--B", "1WNM8nEn_eJDt2alot4FKLGhu0rm4l_Ay", "1JHzsKI4eP4ggqftKLiSNlya71uuX6mp7", "1gwKVZwhmHwrz4fh5ojMQZD5dBBZEwhc-", "1NTfHAldXppB9dlfHS0OpFi4CIvCkNN-E"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Luxury Golf Villa",
                "carpet": "2,800 Sq.Ft.",
                "superBuilt": "3,800 Sq.Ft.",
                "floorBand": "G + 2 Floors",
                "allInPrice": "₹ 3,40,00,000"
            },
            {
                "typ": "Golf Plot 3,000 Sq.Ft.",
                "carpet": "3,000 Sq.Ft.",
                "superBuilt": "3,000 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 1,95,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Wipro Sarjapur Campus",
                        "dist": "10.0 km",
                        "time": "20 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "Indus International School",
                        "dist": "3.0 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "52.0 km",
                        "time": "70 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.835000,77.772000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.835000,77.772000",
        "amenities": [
            {
                "name": "Private Golf Course",
                "icon": "fa-flag"
            },
            {
                "name": "Luxury Golf Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Tennis Courts",
                "icon": "fa-table-tennis"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 36,
        "title": "Purva Park Hill",
        "subtitle": "Tri-Deck Eco-Luxury 3 & 4 BHK Apartments on Kanakapura Road",
        "locationKey": "kanakapura-road-bangalore",
        "locationName": "Off Kanakapura Road, Judicial Layout, South Bengaluru",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.872,
        "lng": 77.548,
        "reraId": "PRM/KA/RERA/1251/310/PR/220601/004946",
        "priceDisplay": "₹2.05 Cr Onwards",
        "basePriceNum": 2.05,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "15 Acres",
        "towers": "4 Towers (2B + G + 20 Floors)",
        "totalUnits": "492 Units",
        "possession": "",
        "heroImage": "https://lh3.googleusercontent.com/d/12Uw1w9VYxwXzedn2mc_43hyzKHnGEv6r",
        "brochureUrl": "https://drive.google.com/file/d/1hlzxLA0WHSCaEVSlMWF5VMXtbHhUVJJA/view",
        "brochures": (() => {
            const files = [{"id": "1hlzxLA0WHSCaEVSlMWF5VMXtbHhUVJJA", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Purva Park Hill is a luxury residential enclave by Puravankara on Kanakapura Road, featuring unique tri-deck apartments with panoramic green views, resort amenities, and rapid metro connectivity.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["12Uw1w9VYxwXzedn2mc_43hyzKHnGEv6r", "1F-XwIKeUKFU9ISmjNwvYIWBQrTwvkgrg", "1rUpkepQLIRnd-NLHuqSO8nSvB3QHkJhF", "1NRihyh6faxB0yM6TUQu4Ftf0cxyb1D-9", "19A4Xu6tc-3-qDguu9A0J30alwaQCGjC2", "1FytHzHvcRi5aPxroGpze5lRDzg96kD-D", "1ONg8lJmiDMeqRhmXUfChhOY0o5VbXD1s", "1F0yF3ZqOK3k0ONPHPOYx1dNAvMSkv8mN", "12UckS4lNmojNhIPaYUIejoDo6gyaDlKw", "1jEStGfKAdB-ALi22wD0sTESaFN3CO3Ma", "1pYNOo5opp-kuO6gUsdmfM94TouBxAXrD", "1ZRWHj5Un0PHK0I1JOePv8zIdxu43bT3m", "1ZiYUxTqkvGY2ZPIXXYwRvS48JezYHNCU"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Tri-Deck",
                "carpet": "1,220 Sq.Ft.",
                "superBuilt": "1,746 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,02,00,000"
            },
            {
                "typ": "4 BHK Grande",
                "carpet": "1,650 Sq.Ft.",
                "superBuilt": "2,380 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,90,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Vajarahalli Metro Station",
                        "dist": "1.2 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Forum South Bangalore Mall",
                        "dist": "3.5 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "Delhi Public School",
                        "dist": "2.0 km",
                        "time": "5 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.872000,77.548000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.872000,77.548000",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Tennis Court",
                "icon": "fa-table-tennis"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 37,
        "title": "Purva Meraki",
        "subtitle": "Uber-Luxury Low-Density 3 & 4 BHK Apartments in HSR Layout",
        "locationKey": "hsr-layout-bangalore",
        "locationName": "Haralur Road, HSR Layout, South-East Bengaluru",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "Boutique High-Rise Apartments",
        "lat": 12.912,
        "lng": 77.645,
        "reraId": "PRM/KA/RERA/1251/310/PR/071022/005307",
        "priceDisplay": "₹3.83 Cr Onwards",
        "basePriceNum": 3.83,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "1.0 Acres",
        "towers": "3 Blocks (2B + G + 8 Floors)",
        "totalUnits": "44 Units",
        "possession": "October 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/152jfactJYv59z1kkxbvzngtjRt1KQq4G",
        "brochureUrl": "https://drive.google.com/file/d/1HHRVbcGmLk48qgmQVOLGaVLsjg_9XXsP/view",
        "brochures": (() => {
            const files = [{"id": "1HHRVbcGmLk48qgmQVOLGaVLsjg_9XXsP", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Purva Meraki is a ultra-low-density luxury boutique residential project in HSR Layout with only 44 limited-edition homes, private lake views, and rooftop skywalks.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["152jfactJYv59z1kkxbvzngtjRt1KQq4G", "1YUSxQwgfjkaHimDhSC5Zzyvqldkg6KjH", "13rVm3jp_NRrscz4kFe-QJ7pnH1z544Qv", "1lS0pcUn6bqYl_sRrk_vJdhMHquP0ZtXU", "1pikVdQfrHR7qlInL42VvKV-iLtKw3jLm", "1XmQWhX3ddsqeq0kBl1HOsiXipX5aejvl", "1RW9yKCmzpw_rVj92UOnsZxNQ-_VSi7k1", "1c3C9mdAaruZ4pgtOxBkZX4R3xBOnkNe9"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,820 Sq.Ft.",
                "superBuilt": "2,523 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,90,00,000"
            },
            {
                "typ": "4 BHK Penthouse",
                "carpet": "2,650 Sq.Ft.",
                "superBuilt": "3,696 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 5,55,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "HSR BDA Complex",
                        "dist": "3.5 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Silk Board Junction",
                        "dist": "4.7 km",
                        "time": "10 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.912000,77.645000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.912000,77.645000",
        "amenities": [
            {
                "name": "Sky Lounge & Terrace Walk",
                "icon": "fa-building"
            },
            {
                "name": "Rooftop Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 38,
        "title": "Purva Atmosphere",
        "subtitle": "Ultra-Luxury World-Class Apartments on Thanisandra Main Road",
        "locationKey": "thanisandra-main-road-bangalore",
        "locationName": "Thanisandra Main Road, Near Manyata Tech Park, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.062,
        "lng": 77.622,
        "reraId": "PRM/KA/RERA/1251/472/PR/190204/002350",
        "priceDisplay": "₹2.40 Cr Onwards",
        "basePriceNum": 2.4,
        "statusTag": "Near Completion",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "12 Acres",
        "towers": "3 Towers (G + 34 Floors)",
        "totalUnits": "939 Units",
        "possession": "March 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1SoRJI7P72M-AgExn-4WnxXYN_4czFRh6",
        "brochureUrl": "https://drive.google.com/file/d/1QL0mSN46XeQ1mIGqHTLFgU2hJbUB6836/view",
        "brochures": (() => {
            const files = [{"id": "1QL0mSN46XeQ1mIGqHTLFgU2hJbUB6836", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Purva Atmosphere is a landmark eco-luxury high-rise development on Thanisandra Main Road featuring air-purification towers, Japanese landscaping, and a rooftop sky bridge.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1SoRJI7P72M-AgExn-4WnxXYN_4czFRh6", "1QvnwsFLtxWee4y0bwPD_oULw6vAasZtK", "1MACK52TOf1JhWd01y5MPYqV8kBvua0Oz", "1ExkouS-1hBKfr5Ov1YbqGq_p3AqF9yIk", "1Q4VTYEhv3xQw-sMfC5M3RfpgLAaAlWf_"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,280 Sq.Ft.",
                "superBuilt": "1,680 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,40,00,000"
            },
            {
                "typ": "4 BHK Sky Suite",
                "carpet": "1,820 Sq.Ft.",
                "superBuilt": "2,420 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 3,60,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Manyata Tech Park",
                        "dist": "2.0 km",
                        "time": "5 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "24.0 km",
                        "time": "28 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.062000,77.622000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.062000,77.622000",
        "amenities": [
            {
                "name": "Rooftop Sky Bridge",
                "icon": "fa-building"
            },
            {
                "name": "Air Filtration System",
                "icon": "fa-wind"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 39,
        "title": "Purva Zenium",
        "subtitle": "Next-Gen Smart 2 & 3 BHK Apartments on Airport Road",
        "locationKey": "international-airport-road-bangalore",
        "locationName": "Hosahalli, International Airport Road, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.186,
        "lng": 77.626,
        "reraId": "PRM/KA/RERA/1251/309/PR/190129/002311; PRM/KA/RERA/1251/309/PR/071022/005303",
        "priceDisplay": "₹1.30 Cr Onwards",
        "basePriceNum": 1.3,
        "statusTag": "Nearing Possession",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "10.5 Acres",
        "towers": "8 Towers (G + 13 Floors)",
        "totalUnits": "872 Units",
        "possession": "",
        "heroImage": "https://lh3.googleusercontent.com/d/138tKFzEAi-IlZWbG39jXyTfd6HiHdfWz",
        "brochureUrl": "https://drive.google.com/file/d/1EwPOgtk97cahkOddE4Uo4I8hOrPidbQV/view",
        "brochures": (() => {
            const files = [{"id": "1EwPOgtk97cahkOddE4Uo4I8hOrPidbQV", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Purva Zenium is a next-generation smart residential project on Airport Road with BluNex AI automation, voice-controlled features, and multi-tier club amenities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["138tKFzEAi-IlZWbG39jXyTfd6HiHdfWz", "1rKc63kzjnzVYoDLY_8cfsZIa8-LoCsc8", "1UHARMeWa4jaLoD8ey1bcdVGvBqvbwAR1", "1KsqN6-Sbp5SCmEqLyDGuadBljx94400g", "1bbkTvqo8LTVpaIZ3EzyDJPTiVNHxZLM9", "1GClhOUqoLWX48JfjaVoRUKIWLAr3fBAE", "19E_7LxOw3Jl69sHuRQjEenFeGkvoa7U1", "1ebn7iKUtxWvDM8gOVtWUtpFpuXYqI54W"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Smart Home",
                "carpet": "880 Sq.Ft.",
                "superBuilt": "1,200 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,25,00,000"
            },
            {
                "typ": "3 BHK Smart Suite",
                "carpet": "1,020 Sq.Ft.",
                "superBuilt": "1,440 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,55,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "12.0 km",
                        "time": "14 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB IT Park",
                        "dist": "9.0 km",
                        "time": "12 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.186000,77.626000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.186000,77.626000",
        "amenities": [
            {
                "name": "AI Smart Home Systems",
                "icon": "fa-robot"
            },
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 40,
        "title": "Purva Orient Grand",
        "subtitle": "Uber-Luxury Italian-Themed 3 & 4 BHK Residences on Lalbagh Road",
        "locationKey": "lalbagh-road-central-bangalore",
        "locationName": "Lalbagh Main Road, Central Bengaluru",
        "bangaloreZone": "bangalore-central",
        "typeKey": "apartment",
        "typeLabel": "Super-Luxury High-Rise Apartments",
        "lat": 12.955,
        "lng": 77.588,
        "reraId": "PRM/KA/RERA/1251/310/PR/210907/004300",
        "priceDisplay": "₹6.20 Cr Onwards",
        "basePriceNum": 6.2,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "1.15 Acres",
        "towers": "Single Tower (2B + G + 24 Floors)",
        "totalUnits": "97 Units",
        "possession": "December 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1CnHlYf12zTIystGY7_rg89DxklIbp3ac",
        "brochureUrl": "https://drive.google.com/file/d/1A4mXYrewwn-ambT25Ft95SsSyJvfDJtw/view",
        "brochures": (() => {
            const files = [{"id": "1A4mXYrewwn-ambT25Ft95SsSyJvfDJtw", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Purva Orient Grand is an ultra-exclusive Italian-inspired sky-mansion development on Lalbagh Road, providing expansive views of Lalbagh Botanical Gardens and home automation.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1CnHlYf12zTIystGY7_rg89DxklIbp3ac", "1OKzyyF7iWOdCtlb-7i1qszsYW-n5_Dpv", "1rnTYZtYHNqViBi62ZCZB6f9JBxXV4vZ2", "1WCKRyQthgAuriHW19co7Mm0ogXl5qhXF", "1yYnTTuDPHGoyDOv6b9jOU9X9DbG-mBJ3", "1gpOsDzNl12olRojX2Xht5il6ag7z7rtK", "1SfQUT3iDkvtjemvB37UH4qqN6C2qudBR", "1sOsd5QBcLn9Obc30Leajk6D9qd4303dI"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Sky Mansion",
                "carpet": "1,450 Sq.Ft.",
                "superBuilt": "2,160 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 6,20,00,000"
            },
            {
                "typ": "4 BHK Sky Mansion",
                "carpet": "2,100 Sq.Ft.",
                "superBuilt": "3,100 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 8,90,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Parks & Vistas",
                "icon": "fa-tree",
                "items": [
                    {
                        "name": "Lalbagh Botanical Gardens",
                        "dist": "0.2 km",
                        "time": "1 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Lalbagh Metro Station",
                        "dist": "0.8 km",
                        "time": "2 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.955000,77.588000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.955000,77.588000",
        "amenities": [
            {
                "name": "Sky Lounge & Bar",
                "icon": "fa-glass-cheers"
            },
            {
                "name": "Heated Infinity Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Italian Marble Lobby",
                "icon": "fa-building"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 41,
        "title": "Purva Silversky",
        "subtitle": "Luxury High-Rise Apartments in Hebbagodi",
        "locationKey": "hebbagodi-electronic-city-bangalore",
        "locationName": "Hebbagodi, Near Electronic City Phase 1, South Bengaluru",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.822,
        "lng": 77.678,
        "reraId": "PRM/KA/RERA/1251/310/PR/151225/008338",
        "priceDisplay": "₹1.35 Cr Onwards",
        "basePriceNum": 1.35,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "5 Acres",
        "towers": "Multi-Tower Enclave",
        "totalUnits": "380 Units",
        "possession": "",
        "heroImage": "https://lh3.googleusercontent.com/d/1V4DRBWNfqEoco5xRt-16t-hpmwJVpsG4",
        "brochureUrl": "https://drive.google.com/file/d/1qbfe7jmsi3VnqONuQaQTk_7b9eHufGEx/view",
        "brochures": (() => {
            const files = [{"id": "1qbfe7jmsi3VnqONuQaQTk_7b9eHufGEx", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Purva Silversky is a completed residential project near Electronic City in Hebbagodi, providing convenient access to major IT corporate campuses.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1V4DRBWNfqEoco5xRt-16t-hpmwJVpsG4", "1k4cgSBKLELGIymzHEO3stPEy0rem0lVQ", "19Hj8AGJrDGxAIgWqGdYa3ri38MEIvpew", "1TK3-B0NdA2u6vCFw8ZnkPdfCK1Ke42-D", "1IwLFB0mOG4VW1VLyOWXOWbN-ybw5stwn", "1IV5cMYG-lIqyAEYXWR9HMGFpHkA3cF3j", "1wVGwULoOOm2VfB6nmVRX5-TcKI-gH00Z", "112jsyAx972wv5kgFHBDfYgwhQMq6xjEy", "1YGZp4SoThcfkJTDnCujC1FtcBHhpdMhP", "1r9f1VRti3hjoKmUkY6Sl9sjR0cqXPN3f", "1CMjg99IHRwnJoBaAJscuYiRAjkqPm6Vp", "14KjGsfMSvjVlY1Zvj-TSFdCU5iCJWWrW", "1Qm2R7kE5Ue1hoOy3FxgJhynr7AoM-F2_", "1UaV5JL5wmbx82QOAfL2bkVQQgQDgOMR1", "1YhbUi01io0kXjC8Ys6iZq8fyUUY8PglU"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Resale",
                "carpet": "1,120 Sq.Ft.",
                "superBuilt": "1,540 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,35,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Infosys Electronic City Campus",
                        "dist": "3.0 km",
                        "time": "7 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Hebbagodi Metro Station",
                        "dist": "0.8 km",
                        "time": "2 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.822000,77.678000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.822000,77.678000",
        "amenities": [
            {
                "name": "Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 42,
        "title": "Azalea at Brigade Meadows",
        "subtitle": "Senior-Friendly 1 & 2 BHK Residences on Kanakapura Road",
        "locationKey": "kanakapura-road-bangalore",
        "locationName": "Kaggalipura, Kanakapura Road, South Bengaluru",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "Low-Rise Senior-Friendly Apartments",
        "lat": 12.825,
        "lng": 77.525,
        "reraId": "PRM/KA/RERA/1251/310/PR/180826/008875",
        "priceDisplay": "₹97 Lakhs Onwards",
        "basePriceNum": 0.97,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "0.64 Acres",
        "towers": "1 Tower (G + 5 Floors)",
        "totalUnits": "40 Units",
        "possession": "July 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1qgSSWLgKI_BSRDKDQFVQAwtzyh5gE_Tw",
        "brochureUrl": "https://drive.google.com/file/d/1DGoJ77FcZYamoI7nzjmf1xgrqu5uRSU9/view",
        "brochures": (() => {
            const files = [{"id": "1DGoJ77FcZYamoI7nzjmf1xgrqu5uRSU9", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Azalea at Brigade Meadows is an exclusive senior-friendly low-rise residential enclave on Kanakapura Road, offering 40 tailored 1 & 2 BHK homes within the established Brigade Meadows township.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1qgSSWLgKI_BSRDKDQFVQAwtzyh5gE_Tw", "1jTXbxn7RitQZiLF3HcahCaURdS8bCD2S", "1coBlH-1TIjlKlh0WViUelVyBzbkrMi0Z", "1a_d_xzya998QSbSH4gCSMLzN5UOVe9H3", "1-C-QD2UvPC8NhGjNFoMA8udqWbt3P1Av", "12AtLioKZdjhF3lKnUUQWUc_SIvMasNiz"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 BHK Senior Home",
                "carpet": "516 Sq.Ft.",
                "superBuilt": "970 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,25,00,000"
            },
            {
                "typ": "2 BHK Senior Home",
                "carpet": "824 Sq.Ft.",
                "superBuilt": "1,486 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,91,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Silk Institute Metro Station",
                        "dist": "3.0 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "Art of Living Ashram",
                        "dist": "5.0 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City via NICE Road",
                        "dist": "12.0 km",
                        "time": "18 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.825000,77.525000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.825000,77.525000",
        "amenities": [
            {
                "name": "Senior-Friendly Elevator & Corridors",
                "icon": "fa-wheelchair"
            },
            {
                "name": "Clubhouse & Activity Lounge",
                "icon": "fa-building"
            },
            {
                "name": "Walking & Jogging Track",
                "icon": "fa-running"
            },
            {
                "name": "24/7 Gated Security & Medical Assistance",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 43,
        "title": "Brigade Belvedere",
        "subtitle": "Modern 1, 2 & 3 BHK High-Rise Apartments at Budigere Cross",
        "locationKey": "budigere-cross-old-madras-road-bangalore",
        "locationName": "Budigere Cross, Off Old Madras Road, East Bengaluru",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.045,
        "lng": 77.728,
        "reraId": "PRM/KA/RERA/1251/446/PR/240326/008549",
        "priceDisplay": "₹2.12 Cr Onwards",
        "basePriceNum": 2.12,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "10.75 Acres",
        "towers": "2 Towers (3B + G + 43 Floors)",
        "totalUnits": "773 Units",
        "possession": "March 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1-doI92pwfujBB2rBlTbzraK0WPK3Kre7",
        "brochureUrl": "https://drive.google.com/file/d/1zEyOqFts7vtUDoPG0mys_ZSg5x1gjT4Q/view",
        "brochures": (() => {
            const files = [{"id": "1zEyOqFts7vtUDoPG0mys_ZSg5x1gjT4Q", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Brigade Belvedere is a landmark 43-story high-rise township development at Budigere Cross designed by Ricardo Bofill, offering 1 to 3.5 BHK luxury homes on 10.75 acres.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1-doI92pwfujBB2rBlTbzraK0WPK3Kre7", "1sOeEbgs7pCsWBcC7kE5_znVvDshZcjT0", "1aLn_7olqQPqst9x_iSYV3ENs6Ai18l2r", "1aCXCkt4DepruYJo_Ya9i90KiWeukSF62", "1FFrameyxcEk8D2GxQiStP6PuYoWCrhnW", "12QQ_RTDypf54HlakqEAGK-XDgmKV20v1", "1UBPUTezHR2sqSx0eHGhvbxlm06_f-k51", "1HIp7v9pyu8Fpnb4fYV38oEL1PXG3kFGa", "16IT3IqqiiT8kNp1AUFaS4CWNsp7MVAbP", "106fW23fwPJpXzmklB-IwZQtbj6Vq2qs8"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 BHK Smart",
                "carpet": "427 Sq.Ft.",
                "superBuilt": "715 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 95,00,000"
            },
            {
                "typ": "2 BHK Premium",
                "carpet": "709 Sq.Ft.",
                "superBuilt": "1,149 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,42,00,000"
            },
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,074 Sq.Ft.",
                "superBuilt": "1,767 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,30,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Tech Park Whitefield",
                        "dist": "10.0 km",
                        "time": "20 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Whitefield Metro Station",
                        "dist": "9.0 km",
                        "time": "18 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "28.0 km",
                        "time": "35 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.045000,77.728000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.045000,77.728000",
        "amenities": [
            {
                "name": "Signature Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool & Splash Park",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multi-sports Courts",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 44,
        "title": "Laurel & Maple at Brigade Orchards",
        "subtitle": "Luxury 1, 2 & 3 BHK Apartments in Devanahalli Township",
        "locationKey": "devanahalli-north-bangalore",
        "locationName": "Brigade Orchards Township, Devanahalli, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.225,
        "lng": 77.708,
        "reraId": "PRM/KA/RERA/1250/303/PR/040326/008505",
        "priceDisplay": "Laurel: ₹99 Lakhs Onwards; Maple: ₹1.25 Cr Onwards",
        "basePriceNum": 0.99,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "135 Acres",
        "towers": "Multi-Tower Block (2B + G + 8 Floors)",
        "totalUnits": "320 Units",
        "possession": "March 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1ZJovk62jyLol6YdsVUtRTVmU4A-OmqZa",
        "brochureUrl": "https://drive.google.com/file/d/1GsdMxbPbOTD2ZHOHrfj95tNcxJpxhQyd/view",
        "brochures": (() => {
            const files = [{"id": "1GsdMxbPbOTD2ZHOHrfj95tNcxJpxhQyd", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Laurel & Maple at Brigade Orchards is a modern mid-rise residential phase inside the 135-acre Brigade Orchards smart township in Devanahalli near the airport.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1ZJovk62jyLol6YdsVUtRTVmU4A-OmqZa", "18OZAdHfVPr_bsXnriBlqVhv7kFXlUdNV", "1sc0woGNnePyNwOhU5mrhw4id55yUZGlp", "1m15XNKUXnnUCM4qANfUsYxX12hX-dPba", "1E4OYwkN4T2EFo7F4bXsIeDTjURx1Gc0e", "1CdfeRil3sEODencOMuSNls63aDDMkvZu", "1yiQ3BLW4Fp2vK0N7xVwz5uzD9DXNpB3a", "1YR4Vr6Lbi5FjHW0Xd0aZqnop-p01mXLQ", "19-hry-WLXiGU5vdFyvvmZct_naAMCltH"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 BHK Smart",
                "carpet": "449 Sq.Ft.",
                "superBuilt": "749 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 80,89,000"
            },
            {
                "typ": "2 BHK Executive",
                "carpet": "723 Sq.Ft.",
                "superBuilt": "1,196 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,15,00,000"
            },
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,051 Sq.Ft.",
                "superBuilt": "1,647 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,75,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "10.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Aerospace Park",
                        "dist": "8.0 km",
                        "time": "10 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.225000,77.708000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.225000,77.708000",
        "amenities": [
            {
                "name": "Township Sports Arena",
                "icon": "fa-football-ball"
            },
            {
                "name": "Clubhouse Signature",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Co-Working Space",
                "icon": "fa-laptop"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 45,
        "title": "Brigade Insignia",
        "subtitle": "Uber-Luxury 3, 4 & 5 BHK Sky Villas in Yelahanka",
        "locationKey": "yelahanka-north-bangalore",
        "locationName": "Kogilu Cross, Yelahanka, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Sky Villa Apartments",
        "lat": 13.108,
        "lng": 77.598,
        "reraId": "PRM/KA/RERA/1251/309/PR/180524/006894",
        "priceDisplay": "₹3.69 Cr Onwards",
        "basePriceNum": 3.69,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "5.88 Acres",
        "towers": "6 Towers (G + 15 Floors)",
        "totalUnits": "379 Units",
        "possession": "December 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/18QVVxdhbdcWN-UYOdULfzQkgLeyJG2b0",
        "brochureUrl": "https://drive.google.com/file/d/1NdsyKQ9k925nwHvpZpROf8cLjan2f6mi/view",
        "brochures": (() => {
            const files = [{"id": "1NdsyKQ9k925nwHvpZpROf8cLjan2f6mi", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Brigade Insignia is an ultra-luxury residential enclave in Yelahanka, featuring 6 towers housing 379 large-format 3, 4 & 5 BHK sky villas with world-class club facilities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["18QVVxdhbdcWN-UYOdULfzQkgLeyJG2b0", "1UwOdfniXo6zDdW6C3kJjICncyZCu_4bu", "16HNOykNaEpI1xJrs09dU6BjxIYpEea48", "1EvflOWmP11HOhjHa5g6K1Rz8kXKknZyM", "1Uao6Maqb_3q-pMNvCthM0RdzwhA_Ll9E", "160oGVbBk2X_nADpfy-lpUB1yfKYBhPTe", "1ZkgNltfddUhwnNL-X4Pcl2EFsEokIdvE", "1AhdEVCGQoQa3SWMY1rTeiSabuCWIkcWm", "1TfetHFJEcIG0NJNjUEaNKAgKFzmaJRV9", "1nAJfvHssAss-ydRJz1ANebMx6kpK15pa", "1D6-P7tRowdrzmbby71ZZ4x8aS2I4F7Ys", "1DG-N3vYORQqwlNGh9KA5GNvx4zCSLDOr", "19elXsBBadsMzQIUwOpBfAOO8rLhHbw2l", "15tb8eythWIlWo2vCq4SbWuTeO_zOCblr", "1Tl1QASVGp07JhdU6rXM_SDcU1LRpNHTJ", "1yVUEsjiSt_AXTgpoSdoxNRWiG3_smA9r", "1YmaU0kXpBVk1Zw7nLmoPUVw921QM6ms6", "1Kra6eE3UC5UAM7xnlVHW6bdyMN9Zd-vI"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Sky Villa",
                "carpet": "1,420 Sq.Ft.",
                "superBuilt": "2,145 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,69,00,000"
            },
            {
                "typ": "4 BHK Sky Villa",
                "carpet": "2,010 Sq.Ft.",
                "superBuilt": "3,066 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 5,27,00,000"
            },
            {
                "typ": "5 BHK Presidential",
                "carpet": "2,780 Sq.Ft.",
                "superBuilt": "4,137 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 6,99,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "RMZ Galleria Mall",
                        "dist": "2.6 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "20.0 km",
                        "time": "24 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.108000,77.598000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.108000,77.598000",
        "amenities": [
            {
                "name": "Clubhouse & Sky Lounge",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Squash & Badminton Courts",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 46,
        "title": "Brigade Lakecrest",
        "subtitle": "Luxury Waterfront Apartments on Old Madras Road",
        "locationKey": "old-madras-road-bangalore",
        "locationName": "Avalahalli, Old Madras Road (NH-75), East Bengaluru",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.038,
        "lng": 77.721,
        "reraId": "PRM/KA/RERA/1251/446/PR/220215/004705",
        "priceDisplay": "₹1.60 Cr Onwards",
        "basePriceNum": 1.6,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "5.5 Acres",
        "towers": "3 Towers (G + 22 Floors)",
        "totalUnits": "410 Units",
        "possession": "December 2028",
        "heroImage": "https://lh3.googleusercontent.com/d/1bm861P6GNQMk7Lc1BjjspxSFqT0Xag-B",
        "brochureUrl": "https://drive.google.com/file/d/1nvMHxbBbqulgHtC9fNIZLeH7uROBmYw-/view",
        "brochures": (() => {
            const files = [{"id": "1nvMHxbBbqulgHtC9fNIZLeH7uROBmYw-", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Brigade Lakecrest is a lake-facing luxury residential project on Old Madras Road offering 2 & 3 BHK homes with unhindered water views and elite clubhouse amenities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1bm861P6GNQMk7Lc1BjjspxSFqT0Xag-B", "1DT6xDODz3aQMDQjtaXmrnGV0_1JkE4P1", "1szrc04Nx7IAeKn4H_0HWKU84DcgsvP6v", "1LeCxOZ_Ft_eVV8EZxY1rVVvc8c3JiDFo", "1CFK6LfHIt83AJkFM8PHrR4JafA8BKtah", "1I2CEQp8qBOcMuas4J2D-qc8aEiu3LnBH", "1Q2filUu-4zlqET-Ak9oLEDCgNrzHxs9C", "1TqnNs4R-PyHwhID-zwmB22D00GVZzIXP", "1oWeJfSyCG9QqeWNEGeSwj01LoHrWH36Q"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Lake View",
                "carpet": "840 Sq.Ft.",
                "superBuilt": "1,210 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,68,00,000"
            },
            {
                "typ": "3 BHK Luxury",
                "carpet": "1,120 Sq.Ft.",
                "superBuilt": "1,620 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,25,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Whitefield",
                        "dist": "9.0 km",
                        "time": "18 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-road",
                "items": [
                    {
                        "name": "Hoskote Expressway Hub",
                        "dist": "4.0 km",
                        "time": "8 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.038000,77.721000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.038000,77.721000",
        "amenities": [
            {
                "name": "Lake Promenade",
                "icon": "fa-water"
            },
            {
                "name": "Signature Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 47,
        "title": "Sattva Aeropolis II",
        "subtitle": "Studio, 1 & 3 BHK Smart Apartments on Airport Main Road",
        "locationKey": "airport-main-road-bangalore",
        "locationName": "Chikkajala, Airport Main Road, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Smart Residential Apartments",
        "lat": 13.165,
        "lng": 77.632,
        "reraId": "PRM/KA/RERA/1250/303/PR/220302/004735",
        "priceDisplay": "₹45.00 Lakhs Onwards",
        "basePriceNum": 0.45,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "10.35 Acres",
        "towers": "4 Towers (G + 15 Floors)",
        "totalUnits": "480 Units",
        "possession": "October 2028",
        "heroImage": "https://lh3.googleusercontent.com/d/10P4VqiHgHmNjDjWAX1RKi3lQfJvR0u-T",
        "brochureUrl": "https://drive.google.com/file/d/1VDVkse76v2z81967N8wJvkrARPaIJnlc/view",
        "brochures": (() => {
            const files = [{"id": "1VDVkse76v2z81967N8wJvkrARPaIJnlc", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Aeropolis II is an urban residential high-rise enclave located on Airport Main Road, North Bengaluru. Offering studio, 1 & 3 BHK layouts, it is designed for working professionals and airport executives seeking rapid access to KIADB Aerospace Park.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["10P4VqiHgHmNjDjWAX1RKi3lQfJvR0u-T", "1c9mCv4ZBuJYk1YvzpwJN6kqfI0Os-b_7", "14ydTL0lnQmj3KozZohI25YUMz6blNTiw", "1dF-hisExZ0ObtYKYpJGc8UIj_rfUpuGX", "1A0sqjWI3nhvwrt0E9CjfXaq_LTzSEKbp", "1CYLU_u132zOFNpOq1Hl2SPVrXKLxHhdd", "1denXeuC1ua8O_9oM3EhOBKvDq8mJz0LP"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Studio Apartment",
                "carpet": "320 Sq.Ft.",
                "superBuilt": "480 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 45,00,000"
            },
            {
                "typ": "1 BHK Smart Home",
                "carpet": "450 Sq.Ft.",
                "superBuilt": "650 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 58,00,000"
            },
            {
                "typ": "3 BHK Executive Suite",
                "carpet": "980 Sq.Ft.",
                "superBuilt": "1,420 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,15,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "12.0 km",
                        "time": "14 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Aerospace Park",
                        "dist": "7.0 km",
                        "time": "9 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Chikkajala Metro Station",
                        "dist": "1.5 km",
                        "time": "3 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.165000,77.632000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.165000,77.632000",
        "amenities": [
            {
                "name": "Aeropolis Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Co-Working Lounges",
                "icon": "fa-laptop"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 48,
        "title": "Sattva Vasanta Skye",
        "subtitle": "Studio, 1, 2, 3 & 4 BHK Residences in Devanahalli",
        "locationKey": "devanahalli-north-bangalore",
        "locationName": "Devanahalli, Airport Corridor, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Smart Residential Apartments",
        "lat": 13.238,
        "lng": 77.712,
        "reraId": "PRM/KA/RERA/1250/303/PR/240524/006898",
        "priceDisplay": "₹79.60 Lakhs Onwards",
        "basePriceNum": 0.8,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "8.5 Acres",
        "towers": "5 Towers (G + 26 Floors)",
        "totalUnits": "820 Units",
        "possession": "May 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/107cUmQYQEwrPpw8_nt0qkd-UKJ1hfz9C",
        "brochureUrl": "https://drive.google.com/file/d/1Uc0cQCNK5axvLx1z2LBMXe9-R7BSSL9b/view",
        "brochures": (() => {
            const files = [{"id": "1Uc0cQCNK5axvLx1z2LBMXe9-R7BSSL9b", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Vasanta Skye is a multi-tier residential project in Devanahalli near Kempegowda International Airport. Featuring versatile studio to 4 BHK configurations, it offers Sky-Lounge amenities, work-from-home pods, and sports facilities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["107cUmQYQEwrPpw8_nt0qkd-UKJ1hfz9C", "1baeOyGs9Sdga5xbs5MJlq_Q1FZ97kDw2", "1k2cRfWtEg7zbX_pOFvtWwJW9Ekw08Qii", "1fwAQsDjjHwaiQ9dWbimyNSGhwg8QnFKY", "1ddImEx2vNv14SjmbNKq5SKC_mkw1gwhe", "12ExDTO-SIZA75LDAzcbxNB5eUGw6CfOp", "1Ho1ncRE6oMprw2751CgkWPdmONTKV4Aj"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Studio Apartment",
                "carpet": "350 Sq.Ft.",
                "superBuilt": "520 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 79,60,000"
            },
            {
                "typ": "2 BHK Residence",
                "carpet": "750 Sq.Ft.",
                "superBuilt": "1,120 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,25,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,080 Sq.Ft.",
                "superBuilt": "1,620 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,82,00,000"
            },
            {
                "typ": "4 BHK Sky Villa",
                "carpet": "1,620 Sq.Ft.",
                "superBuilt": "2,416 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 2,70,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "9.0 km",
                        "time": "11 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Hardware & Aerospace Park",
                        "dist": "7.5 km",
                        "time": "9 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Galleria Mall Yelahanka",
                        "dist": "16.0 km",
                        "time": "20 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.238000,77.712000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.238000,77.712000",
        "amenities": [
            {
                "name": "Sky Lounge",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multi-purpose Sports Courts",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 49,
        "title": "Sattva Lumina",
        "subtitle": "Studio, 1, 2, 2.5 & 3 BHK Apartments in Yelahanka",
        "locationKey": "yelahanka-north-bangalore",
        "locationName": "Rajanukunte, Yelahanka Corridor, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Township",
        "lat": 13.142,
        "lng": 77.575,
        "reraId": "PRM/KA/RERA/1251/309/PR/240215/006622",
        "priceDisplay": "₹42.00 Lakhs Onwards",
        "basePriceNum": 0.42,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "12.8 Acres",
        "towers": "8 Towers (G + 29 Floors)",
        "totalUnits": "1,540 Units",
        "possession": "December 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1c8Gfue-ZQfDD-HumXD_9di5eTBpAuqop",
        "brochureUrl": "https://drive.google.com/file/d/1xQP-yImj276uKfYnDF53W8fNkApps78g/view",
        "brochures": (() => {
            const files = [{"id": "1xQP-yImj276uKfYnDF53W8fNkApps78g", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Lumina is an expansive residential township in Yelahanka, North Bengaluru. Spanning 12.8 acres, it provides studio to 3 BHK homes with over 80% open landscape, active sports arenas, and quick connectivity to Airport Road and Yelahanka Junction.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1c8Gfue-ZQfDD-HumXD_9di5eTBpAuqop", "1IfvPAmEbd1ijpGsjaQ_6USTSJiEwtnCY", "1613YuOyorgnKqDuNB4DizmwV08-j6wxs", "15y5Zbl-KDBIJnbwTG5y4QJcesW088e0h", "167wqxyWswfB4BmM9_EIBGph1ek9SQG4_", "1B_pxECR57_O3Rr2b3mxyvwTXtw60RpUY", "1dXmB05uHf_PxUZ1bE_DdROxmjD8addLp", "1lSLusHmGYkgycWmwtybDOZIfCXB1dNAl", "1zKyRhwRPHcUN5Ck_eiuR9TmbR0yqrV8k", "1Co0scCH38s01VZ_nQcPf_F-hujrCCr-Q", "1R18E3pVZk--WOt2dbFZjDbKgHh0WEkUM", "1Pobpkz3eGyL8hKx2-J5dDQqFKU1kGqdR", "1dJLwk_XYe9q3-Ico7zLky3f2kCtQf6fR", "1myjVdV6WJi-N0738YwfnSI1pQNK7soDd", "1cb1Butq6tUzsY0nOGMB7ffHpWCS06WmC", "1NSIJuicOP2iXmQkjHpnPealiAmATayM9", "1hLC9ZyeE3Yz9GOVPeVm1-bfeMUhytXlD", "1E1_-u_Ugp25cA6hyfJAmAc0z5un6Bf64"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Studio Apartment",
                "carpet": "280 Sq.Ft.",
                "superBuilt": "420 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 42,00,000"
            },
            {
                "typ": "1 BHK Smart Home",
                "carpet": "420 Sq.Ft.",
                "superBuilt": "630 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 58,00,000"
            },
            {
                "typ": "2 BHK Apartment",
                "carpet": "740 Sq.Ft.",
                "superBuilt": "1,110 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,02,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,050 Sq.Ft.",
                "superBuilt": "1,580 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,48,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Yelahanka Railway Station",
                        "dist": "6.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "RMZ Galleria Mall",
                        "dist": "7.0 km",
                        "time": "14 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "21.0 km",
                        "time": "25 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.142000,77.575000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.142000,77.575000",
        "amenities": [
            {
                "name": "Lumina Central Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Olympic-Length Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Squash & Tennis Courts",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Multi-Tier Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 50,
        "title": "Sattva Songbird",
        "subtitle": "Studio, 1, 2, 3 BHK & Row Villas on Budigere Main Road",
        "locationKey": "budigere-cross-old-madras-road-bangalore",
        "locationName": "Budigere Main Road, Off Old Madras Road, East Bengaluru",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "mixed",
        "typeLabel": "Integrated Apartment & Row Villa Township",
        "lat": 13.068,
        "lng": 77.745,
        "reraId": "PRM/KA/RERA/1251/446/PR/240315/006718",
        "priceDisplay": "₹52.00 Lakhs Onwards",
        "basePriceNum": 0.52,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "12.0 Acres",
        "towers": "4 Towers + Villa Sector",
        "totalUnits": "1,100 Units",
        "possession": "March 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1KmhC2MXp0VI56Pr1Olkt5tpIghb3vhHv",
        "brochureUrl": "https://drive.google.com/file/d/1vS2sP9zW7v2acm1P6Z_MiroIC64R4MG6/view",
        "brochures": (() => {
            const files = [{"id": "1vS2sP9zW7v2acm1P6Z_MiroIC64R4MG6", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Songbird is a mixed residential community on Budigere Main Road, East Bengaluru. Offering both compact smart apartments and luxury row villas, it combines green spaces with fast access to Whitefield ITPL and Airport corridor.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1KmhC2MXp0VI56Pr1Olkt5tpIghb3vhHv", "1cLTgihhvZCpko3tTTdAZaef_RZSR85X0", "1oWh_MD01YsGHss2ffAuwUhZrqKRC8y-D", "1BomNJwaVWoQMcBtFH9D22c99zctIF1a8", "1Efc3Ta4j5L86qk1wqME0lHF71Losh-ZD", "1ZLJhSeFTg3sQ2DPhPpwuXnskow5IkW4K", "10gYh0mL_EcYhPLg3hVubDU2DUVvPv-Gr", "13hbUK-ccuKU0TOx0_IrgJ8p6U9KYDNq7", "1rvl7p_0fuPwCEx10eOlUtpstgbeGOrK0", "10W2sP6ePX32Xoaw_U0YjLoDAZN3ZvNWe", "1MY-xDIpMnCxccHHYuRE6cORPN1dtN4jI"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Studio Apartment",
                "carpet": "310 Sq.Ft.",
                "superBuilt": "465 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 52,00,000"
            },
            {
                "typ": "2 BHK Apartment",
                "carpet": "760 Sq.Ft.",
                "superBuilt": "1,140 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,18,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,120 Sq.Ft.",
                "superBuilt": "1,680 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,72,00,000"
            },
            {
                "typ": "4 BHK Row Villa",
                "carpet": "2,200 Sq.Ft.",
                "superBuilt": "3,100 Sq.Ft.",
                "floorBand": "G + 2 Floors",
                "allInPrice": "₹ 3,60,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Whitefield",
                        "dist": "11.5 km",
                        "time": "22 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Orion Uptown Mall",
                        "dist": "3.0 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Airport",
                        "dist": "25.0 km",
                        "time": "30 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.068000,77.745000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.068000,77.745000",
        "amenities": [
            {
                "name": "Songbird Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Resort Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Indoor Badminton Courts",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Pet Park & Trails",
                "icon": "fa-dog"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 51,
        "title": "Sattva Vasanta Cove",
        "subtitle": "Co-Living & Studio, 1 BHK Apartments in Devanahalli",
        "locationKey": "devanahalli-north-bangalore",
        "locationName": "Devanahalli, Airport Corridor, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "Boutique Residential Apartments",
        "lat": 13.241,
        "lng": 77.711,
        "reraId": "PRM/KA/RERA/1250/303/PR/041225/008310",
        "priceDisplay": "₹56.00 Lakhs Onwards",
        "basePriceNum": 0.56,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "1.28 Acres",
        "towers": "1 Tower (G + 14 Floors)",
        "totalUnits": "200 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1-OHJzsUQ9Wl3ajDoF0QdU-4pqN0c6StQ",
        "brochureUrl": "https://drive.google.com/file/d/12S001XbRDeS_FS-Si4yn8vfAW5hPQpth/view",
        "brochures": (() => {
            const files = [{"id": "12S001XbRDeS_FS-Si4yn8vfAW5hPQpth", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Vasanta Cove is a specialized boutique apartment project in Devanahalli tailored for young tech creators, featuring 1 BHK units, co-working pods, podcast studios, VR gaming zones, and influencer spaces.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1-OHJzsUQ9Wl3ajDoF0QdU-4pqN0c6StQ", "1D9NyQ0NBL64A1vbxUAcOO1LBFKB8bsNE", "1SYYn7ZTXnavvOZa-H0UmCl8468t79oEr", "1sYU_fPhKk4TiiTRia2_Ap4Vyzj8RewFN", "1t8diaVMNkr3u54tEP_acC0yMXcUxVooL", "1EUguF_ssY43a9M6RDM7_yFTicTs-tsrk", "1m82klJ0W4uZFB93fg_zr1k0IdNiOf8AA", "1YxaK5OjZAcXtghFnjEiv_gUwB-r2JWXF", "12Jox394KF-nTNpYJ4C73KaMAWoGaqgtS"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Studio Apartment",
                "carpet": "360 Sq.Ft.",
                "superBuilt": "532 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 56,00,000"
            },
            {
                "typ": "1 BHK Executive Suite",
                "carpet": "580 Sq.Ft.",
                "superBuilt": "932 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 92,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "9.2 km",
                        "time": "11 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Aerospace Park",
                        "dist": "7.5 km",
                        "time": "9 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.241000,77.711000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.241000,77.711000",
        "amenities": [
            {
                "name": "Creative Studio & Podcast Zone",
                "icon": "fa-microphone"
            },
            {
                "name": "VR Gaming Room",
                "icon": "fa-gamepad"
            },
            {
                "name": "Co-Working Space",
                "icon": "fa-laptop"
            },
            {
                "name": "Rooftop Lounge",
                "icon": "fa-building"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 52,
        "title": "Sattva Park Cubix II",
        "subtitle": "Studio, 1, 2 & 3 BHK Apartments in Devanahalli",
        "locationKey": "devanahalli-north-bangalore",
        "locationName": "Off NH-44, Devanahalli, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Enclave",
        "lat": 13.235,
        "lng": 77.708,
        "reraId": "PRM/KA/RERA/1250/303/PR/170916/000450",
        "priceDisplay": "₹55.00 Lakhs Onwards",
        "basePriceNum": 0.55,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "18 Acres",
        "towers": "6 Towers (G + 14 Floors)",
        "totalUnits": "810 Units",
        "possession": "September 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/10OIx0S3g8ZSMLO9K4sqkF6y7fXegAX-S",
        "brochureUrl": "https://drive.google.com/file/d/1GZADff93o1t4z8C88R8PX-9wK7tvms7x/view",
        "brochures": (() => {
            const files = [{"id": "1GZADff93o1t4z8C88R8PX-9wK7tvms7x", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Park Cubix II is Phase 2 of the landmark Park Cubix residential project in Devanahalli. Surrounded by 79% open green views, it offers 2 fully-functional clubhouses, bowling alleys, and sports infrastructure.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["10OIx0S3g8ZSMLO9K4sqkF6y7fXegAX-S", "1YfIgFMsLrrXorwxapY6tki4gd4IIQ0yS", "1z180sra4FBO-Llnp0V4fyc556gn3zmSv", "1dFOD7TrtS4NfGB-POrurF5tdf6czT2DW", "1h0SIx0W37a6N1RiNsskqVDn-5ygNBVqK", "1w-DYfI73n6Rw3mJL30j5fmzEilS8NmYP", "1SGq3SilZ7GNf2UV0HzXCJzmxG4WTFJTJ", "1eMGk2d6FLMubTSHJ3TgL8XywwFQBzdpf", "1cCpvsIu-xF3Fhvt4FLk6KxCLwV1Ap8mu", "1Fn4HCNL8Go6TF0iLnB2iMfWwx9S3G8DB", "1pyf-8bdsaui5iadditD3O6xPeSiypPbi", "15kat2DTl6mi_4tqhnXIi7ci96qR3bznw", "184jf2cQXoqhzM1hgOmhzNNJgRPWpkqJA", "1p3uoQnuYHObhlpRCwNjqSBPk4j9IXy5E", "1u1orpZ-LZ-yF1kRorL-2YelrDTp8nIhk"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Studio Apartment",
                "carpet": "300 Sq.Ft.",
                "superBuilt": "449 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 55,00,000"
            },
            {
                "typ": "1 BHK Smart Home",
                "carpet": "450 Sq.Ft.",
                "superBuilt": "656 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 68,00,000"
            },
            {
                "typ": "2 BHK Apartment",
                "carpet": "680 Sq.Ft.",
                "superBuilt": "998 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 98,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,120 Sq.Ft.",
                "superBuilt": "1,702 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,40,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "10.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Devanahalli SEZ",
                        "dist": "6.0 km",
                        "time": "8 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.235000,77.708000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.235000,77.708000",
        "amenities": [
            {
                "name": "2 Twin Clubhouses",
                "icon": "fa-building"
            },
            {
                "name": "Bowling Alley",
                "icon": "fa-bowling-ball"
            },
            {
                "name": "Swimming Pools",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 53,
        "title": "Sattva Simplicity",
        "subtitle": "Compact Studio & 1 BHK Homes in Rajarajeshwari Nagar",
        "locationKey": "rajarajeshwari-nagar-rr-nagar-bangalore",
        "locationName": "RR Nagar, Off Mysore Road, West Bengaluru",
        "bangaloreZone": "bangalore-south-west",
        "typeKey": "apartment",
        "typeLabel": "Boutique Low-Rise Apartments",
        "lat": 12.928,
        "lng": 77.522,
        "reraId": "PRM/KA/RERA/1251/310/PR/220215/004702",
        "priceDisplay": "₹48.00 Lakhs Onwards",
        "basePriceNum": 0.48,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "1.8 Acres",
        "towers": "2 Towers (G + 8 Floors)",
        "totalUnits": "180 Units",
        "possession": "June 2028",
        "heroImage": "https://lh3.googleusercontent.com/d/1VbP6KZrd4mj8FtCS7OPl7EvMvhs-R2s6",
        "brochureUrl": "https://drive.google.com/file/d/1cgK9bbjQ_qcgmXJ_RSOdFA-GyedAWtoj/view",
        "brochures": (() => {
            const files = [{"id": "1cgK9bbjQ_qcgmXJ_RSOdFA-GyedAWtoj", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Simplicity is an urban apartment community in Rajarajeshwari Nagar (RR Nagar) off Mysore Road, offering studio & 1 BHK residences for young professionals and university students.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1VbP6KZrd4mj8FtCS7OPl7EvMvhs-R2s6", "1hfnf_KumdJ3UJT2SEyZFCI0TL-UmYn4l", "1840bPv9SpVHKaGZ0vmVch2Ewzpl0hOYv", "1sxY8ofCDxXYJc4-sjH_6l1SW0bH4E3Wk", "1P0NkHcdAOeFBxGX7-Fyz1N4NUAXkKlh2"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Studio Apartment",
                "carpet": "290 Sq.Ft.",
                "superBuilt": "435 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 48,00,000"
            },
            {
                "typ": "1 BHK Residence",
                "carpet": "420 Sq.Ft.",
                "superBuilt": "630 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 65,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "RR Nagar Metro Station",
                        "dist": "1.2 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "RV College of Engineering",
                        "dist": "2.5 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Gopalan Arcade Mall",
                        "dist": "2.0 km",
                        "time": "5 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.928000,77.522000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.928000,77.522000",
        "amenities": [
            {
                "name": "Boutique Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Terrace Fitness Area",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Co-Working Zone",
                "icon": "fa-laptop"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 54,
        "title": "Sattva Forest Ridge",
        "subtitle": "Forest-Themed 1, 2, 2.5, 3 & 4 BHK High-Rise in JP Nagar 9th Phase",
        "locationKey": "jp-nagar-bangalore",
        "locationName": "Anjanapura, JP Nagar 9th Phase, South Bengaluru",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "Forest-Themed High-Rise Apartments",
        "lat": 12.868,
        "lng": 77.562,
        "reraId": "PRM/KA/RERA/1251/310/PR/241224/007315",
        "priceDisplay": "₹70.00 Lakhs Onwards",
        "basePriceNum": 0.7,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "4.0 Acres",
        "towers": "3 Towers (G + 30 Floors)",
        "totalUnits": "407 Units",
        "possession": "December 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1dGXWhDxNiHTPZrfEJqfx2iL4qG0yIp4w",
        "brochureUrl": "https://drive.google.com/file/d/1Z0qGv-fMdKGW19kKcKA7-eSu_7g4MImK/view",
        "brochures": (() => {
            const files = [{"id": "1Z0qGv-fMdKGW19kKcKA7-eSu_7g4MImK", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Forest Ridge is a forest-themed residential project in Anjanapura, JP Nagar 9th Phase. Featuring three 30-story towers amidst 70%+ green cover, it offers fast access to Vajarahalli Metro Station.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1dGXWhDxNiHTPZrfEJqfx2iL4qG0yIp4w", "1zsArhNobOoEHxTvphYRc-yjVbYZ6ASWD", "1GmKta53121LxYtid681ttlFHR2319uz_", "1Gf3d_MSkfS1UuYcE6PZt4SJYCV1Ie_s9", "1LPJMqq-vWdUjV8U7QMNoEjEpm-O6zpHP", "10wyEz0SFPJk5wqBAFIxZ4QG7atIuP7Cf"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 BHK Smart Residence",
                "carpet": "500 Sq.Ft.",
                "superBuilt": "732 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 70,00,000"
            },
            {
                "typ": "2 BHK Apartment",
                "carpet": "810 Sq.Ft.",
                "superBuilt": "1,200 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,20,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,120 Sq.Ft.",
                "superBuilt": "1,688 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,73,00,000"
            },
            {
                "typ": "4 BHK Flagship Residence",
                "carpet": "1,980 Sq.Ft.",
                "superBuilt": "2,975 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 2,97,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Vajarahalli Metro Station",
                        "dist": "1.8 km",
                        "time": "4 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Forum South Mall",
                        "dist": "4.0 km",
                        "time": "9 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City via NICE Expressway",
                        "dist": "10.0 km",
                        "time": "15 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.868000,77.562000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.868000,77.562000",
        "amenities": [
            {
                "name": "Forest Canopy Walkways",
                "icon": "fa-tree"
            },
            {
                "name": "Grand Resident Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 55,
        "title": "Sattva Ashraya",
        "subtitle": "Affordable 1.5, 2 & 3 BHK Homes on Mysore Expressway",
        "locationKey": "bidadi-mysore-expressway-bangalore",
        "locationName": "Bidadi, Bengaluru-Mysore Expressway, West Bengaluru",
        "bangaloreZone": "bangalore-south-west",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Affordable Township",
        "lat": 12.802,
        "lng": 77.382,
        "reraId": "PRM/KA/RERA/1251/310/PR/201001/003630",
        "priceDisplay": "₹32.00 Lakhs Onwards",
        "basePriceNum": 0.32,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "4.2 Acres",
        "towers": "4 Towers (G + 14 Floors)",
        "totalUnits": "660 Units",
        "possession": "December 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1haneE-Ey5vSmEGS7YtYI3x3WGwfCvBKD",
        "brochureUrl": "https://drive.google.com/file/d/1jSqx4JqLuM_7A84vD3WAM2nwFfeVmwPX/view",
        "brochures": (() => {
            const files = [{"id": "1jSqx4JqLuM_7A84vD3WAM2nwFfeVmwPX", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Ashraya is an affordable residential community situated along the Bengaluru-Mysore Expressway at Bidadi. Featuring 1.5, 2 & 3 BHK homes, it serves industrial professionals in Bidadi SEZ and Kumbalgodu.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1haneE-Ey5vSmEGS7YtYI3x3WGwfCvBKD", "1UndGI24PhpINBAJVLxqnxx_iiuIjDytb", "1k0tWF8rKkSrQC9hUzFUwMWiNuqCEIX9Q", "1Ifzk71dWJGqfzNToUks9s3TosTeriCKj", "1Yc4y3d-Of1c6IIJS2Lu8LKkgOivjA8Vc"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1.5 BHK Smart Home",
                "carpet": "380 Sq.Ft.",
                "superBuilt": "570 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 32,00,000"
            },
            {
                "typ": "2 BHK Apartment",
                "carpet": "580 Sq.Ft.",
                "superBuilt": "870 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 48,00,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "720 Sq.Ft.",
                "superBuilt": "1,080 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 62,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Bidadi Industrial Area",
                        "dist": "2.0 km",
                        "time": "4 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Kengeri Metro Terminal",
                        "dist": "14.0 km",
                        "time": "18 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.802000,77.382000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.802000,77.382000",
        "amenities": [
            {
                "name": "Ashraya Resident Club",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Children Play Areas",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 56,
        "title": "Sattva Songbird Phase II",
        "subtitle": "Luxury 2 & 3 BHK High-Rise Apartments on Budigere Main Road",
        "locationKey": "budigere-cross-old-madras-road-bangalore",
        "locationName": "Budigere Main Road, Off Old Madras Road, East Bengaluru",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.0685,
        "lng": 77.7455,
        "reraId": "PRM/KA/RERA/1251/446/PR/240315/006719",
        "priceDisplay": "₹1.22 Cr Onwards",
        "basePriceNum": 1.22,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "12.0 Acres",
        "towers": "Dedicated High-Rise Towers",
        "totalUnits": "420 Units",
        "possession": "March 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1Bv1Zbfnby5uyTNpUvlKA3Y0FmIe3XKz-",
        "brochureUrl": "https://drive.google.com/file/d/1z5QEF5JjzTTagTHWrug00zFQcVST4qgZ/view",
        "brochures": (() => {
            const files = [{"id": "1z5QEF5JjzTTagTHWrug00zFQcVST4qgZ", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Songbird Phase II is the high-rise apartment phase within the Songbird township on Budigere Main Road. It offers 2 & 3 BHK luxury residences overlooking central gardens and clubhouse zones.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1Bv1Zbfnby5uyTNpUvlKA3Y0FmIe3XKz-", "14vDViQDDkPBi1Ej64nje7zg9gdwkGdmY", "194pyGwW-k6N-j03stJEgb6C7aO_mplou", "114mxAAvb8QnE9lFVQho2l1WxMKS-Dyj8", "1s60TzbDWsEOnvr-IlNHrRqNJJiLtWXZV", "1J87kWeNOq7tJWen0WGunpqEWXjpsCZ4t", "1tq4x1p-PUwrTBj4wYeKIrsj2oZ-7wacg", "17ZSAtJQKzqzYkci7ZhqXiBHDJFcbfuLH", "1petMLDUDwRdXqCoO6FrF6Mmze-oSf7Yp", "1sUKfO7iONDNb1VT_JTXO5WHeQik9ypC5", "1a9VLdgalIqB4D2IKe1Q83Ab9l42xclxk"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "780 Sq.Ft.",
                "superBuilt": "1,160 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,22,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,150 Sq.Ft.",
                "superBuilt": "1,710 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,78,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Whitefield",
                        "dist": "11.5 km",
                        "time": "22 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Orion Uptown Mall",
                        "dist": "3.0 km",
                        "time": "6 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.068500,77.745500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.068500,77.745500",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Sports Arena",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 57,
        "title": "Sattva City",
        "subtitle": "Mega Township 2, 3 & 4 BHK Apartments on Airport Road",
        "locationKey": "international-airport-road-bangalore",
        "locationName": "Chikkajala, Airport Main Road, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "Integrated High-Rise Township",
        "lat": 13.168,
        "lng": 77.632,
        "reraId": "PRM/KA/RERA/1250/303/PR/230215/005710",
        "priceDisplay": "₹1.45 Cr Onwards",
        "basePriceNum": 1.45,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "50.0 Acres",
        "towers": "Multi-Tower Township",
        "totalUnits": "2,400 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1EmlwLpDa2R2LdYqpHWFdT_bbukaiZzk9",
        "brochureUrl": "https://drive.google.com/file/d/1oE7ifOsQ-mDdhjOPyrQNHEKimMDy6PNP/view",
        "brochures": (() => {
            const files = [{"id": "1oE7ifOsQ-mDdhjOPyrQNHEKimMDy6PNP", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva City is an integrated township development situated on Bengaluru Airport Road near Chikkajala. Spanning 50 acres, it offers 2, 3 & 4 BHK residences with high-street commercial plazas and lakes.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1EmlwLpDa2R2LdYqpHWFdT_bbukaiZzk9", "15wdZOcAo6WwylvyYeN8w9C1HyOjn40-4", "1LrVjRBUz7BFnoA-AgsKOK5mHAg1spH0j", "1zYVmBRymGq1aLywzQGEqxloimf-eF9ZX", "1ZS9nUVH-RxdkYNBuIILpAbrn0lhL3kkV", "1wOjYu1i2udpazfBH94n5iecqAIyKdlnS", "1MNeqbssWJPhbtYgknjeXrt0GGSYDcQdM", "1lkOTZk3772N3VmQqzfYhRMajoTBMIxiG", "1jaZ_CFzqgmxHjdmAX4SzLLvMj8Gje-O7", "1vpxTK6YqXxqs3-ghdlw6QTQ-VcdMXur2", "1neIMXP9YHZZbGVsp5c4rnxrEUrNM_sym", "1bXXAvTIDH2Lks2JLMet6vKOCOShTx8na", "14uCOCAqNwvutCThCxWfB31u-QipWvOTj", "10COunK7nArqMLB4gjARvHJbSDGIVRow2", "1rHFnXllTa0IZ2eGbGG0UsScZEVo2U80h", "1eyJgIeIf_GI0KohSNAvNdgSm_4iLzsPY", "1lHfh386phWBNZ6av8KEuFPxXFn0V_bPF", "15d6YtFy_VFZHFHqRm9XrWFVBSXMOy2-k", "1KbQQ0ivc5v6m2BKq5-7yVVeGnoEW0umS"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Residence",
                "carpet": "780 Sq.Ft.",
                "superBuilt": "1,180 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,45,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,180 Sq.Ft.",
                "superBuilt": "1,720 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,10,00,000"
            },
            {
                "typ": "4 BHK Sky Mansion",
                "carpet": "1,750 Sq.Ft.",
                "superBuilt": "2,550 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 3,15,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "11.0 km",
                        "time": "13 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Aerospace Park",
                        "dist": "6.5 km",
                        "time": "8 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.168000,77.632000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.168000,77.632000",
        "amenities": [
            {
                "name": "Mega Township Club",
                "icon": "fa-building"
            },
            {
                "name": "Central Park Lagoon",
                "icon": "fa-water"
            },
            {
                "name": "Olympic Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 58,
        "title": "Sattva Bliss",
        "subtitle": "Modern 2 BHK High-Rise Apartments at Nimbekaipura",
        "locationKey": "old-madras-road-bangalore",
        "locationName": "Nimbekaipura, Off Old Madras Road, East Bengaluru",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.028,
        "lng": 77.742,
        "reraId": "PRM/KA/RERA/1251/446/PR/210302/004010",
        "priceDisplay": "₹72.00 Lakhs Onwards",
        "basePriceNum": 0.72,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.3 Acres",
        "towers": "3 Towers (G + 14 Floors)",
        "totalUnits": "338 Units",
        "possession": "December 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1AusrSvgw3txiLWAN82vv9PU1gCOUbnFV",
        "brochureUrl": "https://drive.google.com/file/d/1q-PoChCICKCVihWAM-GEr7ZzWu3T_7h4/view",
        "brochures": (() => {
            const files = [{"id": "1q-PoChCICKCVihWAM-GEr7ZzWu3T_7h4", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Bliss is an modern 2 BHK apartment development at Nimbekaipura, off Old Madras Road. Designed for young IT professionals, it offers efficient floor plans, sports courts, and quick reach to Hoskote SEZ.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1AusrSvgw3txiLWAN82vv9PU1gCOUbnFV", "1n15WC2dvvI3GWwRh_TAl-xRFI7g57iJL", "19b8rfpF0b7jnVO-bIQVZKHgl0ZQ5T0C3", "1zWsWDPReVKHQlQJ1BCy9-EdWABH-uAsj", "1JgfJDdJ4Y7US1OvCSu106V0cdwzXmlC1"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Compact",
                "carpet": "580 Sq.Ft.",
                "superBuilt": "870 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 72,00,000"
            },
            {
                "typ": "2 BHK Regular",
                "carpet": "650 Sq.Ft.",
                "superBuilt": "980 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 82,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Whitefield",
                        "dist": "9.0 km",
                        "time": "18 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Orion Uptown Mall",
                        "dist": "2.5 km",
                        "time": "5 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.028000,77.742000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.028000,77.742000",
        "amenities": [
            {
                "name": "Bliss Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multi-sports Court",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 59,
        "title": "Sattva Aangane",
        "subtitle": "Luxury 3 & 4 BHK Apartments at Budigere Cross",
        "locationKey": "budigere-cross-old-madras-road-bangalore",
        "locationName": "Budigere Cross, Off Old Madras Road, East Bengaluru",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Luxury Apartments",
        "lat": 13.065,
        "lng": 77.741,
        "reraId": "PRM/KA/RERA/1251/446/PR/240515/006850",
        "priceDisplay": "₹1.85 Cr Onwards",
        "basePriceNum": 1.85,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "5.5 Acres",
        "towers": "3 Towers (G + 28 Floors)",
        "totalUnits": "380 Units",
        "possession": "June 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1oHvCRit1CZWErZMCZvPB9L9rB7ul0tbZ",
        "brochureUrl": "https://drive.google.com/file/d/1arE8ssYxHV8vFmfgjdKpxRs6ieUAV6cQ/view",
        "brochures": (() => {
            const files = [{"id": "1arE8ssYxHV8vFmfgjdKpxRs6ieUAV6cQ", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Aangane is a high-rise luxury residential project located at Budigere Cross off Old Madras Road. Offering spacious 3 & 4 BHK homes, it features courtyard design, private balconies, and sports amenities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1oHvCRit1CZWErZMCZvPB9L9rB7ul0tbZ", "14lAA6T8fu8ICC4cmGsboScX3NGm5wHjP", "1ztWp6gXLvzWF09O6hltOnzjoq1r90tVy", "1UFD7NRnuChG4gE7ukSfX0v4tvvnxsiC_", "1wc0pnvAy5341AkIvOAStm5_Owt3iwBh9", "1jXn-zUA9kvUK5kd8VVRF4MSV5fyeDqd7", "1RfQJVApYmKp1k1XSgg0mkkiX9Twf0YrY", "1ev-HxE5KSw0DtXR7rFMKEM4fE5Zcca5j", "1AjjQLhcNJomA9rtHiQGPSDGTVLqRmpzw", "1zW3yayeo-AXFRIqUXyckOp9688Ub6oGU", "1O3fzzQvtjBtaJT4yaLVRdie4YChLquJo", "13GL1RZGU5nCPPbI8SPsCAfOkRGyhVULO", "1D9AaS5NUXfkQERdOh5EwpQPQonoe9UyE", "1PEZGT5xqjIKrNA3IXJCZD1Jut9VXB9VV", "1Y0cAwFH_Jwnt4oAe8q1RFlUennB7ANFw", "1oMp5hZooBHSOONt4KkGduOumPtBQkcDc"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury Residence",
                "carpet": "1,180 Sq.Ft.",
                "superBuilt": "1,720 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,85,00,000"
            },
            {
                "typ": "4 BHK Sky Residence",
                "carpet": "1,650 Sq.Ft.",
                "superBuilt": "2,420 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,60,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Whitefield",
                        "dist": "11.0 km",
                        "time": "22 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Orion Uptown Mall",
                        "dist": "3.2 km",
                        "time": "6 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.065000,77.741000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.065000,77.741000",
        "amenities": [
            {
                "name": "Courtyard Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 60,
        "title": "Sattva Aaranya",
        "subtitle": "Ultra-Luxury 3 & 4 BHK Apartments at Jnanabharathi Metro",
        "locationKey": "mysore-road-bangalore",
        "locationName": "Mysore Main Road, Next to Jnanabharathi Metro, West Bengaluru",
        "bangaloreZone": "bangalore-south-west",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.935,
        "lng": 77.502,
        "reraId": "PRM/KA/RERA/1251/310/PR/240228/006680",
        "priceDisplay": "₹3.16 Cr Onwards",
        "basePriceNum": 3.16,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "4.8 Acres",
        "towers": "3 Towers (G + 32 Floors)",
        "totalUnits": "310 Units",
        "possession": "December 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1oDWSTtgs9jES4Ff0M5iH5CTh5nPtoWd6",
        "brochureUrl": "https://drive.google.com/file/d/1TOF4edNJPjzyS8k57AstMlsVM4beU-jA/view",
        "brochures": (() => {
            const files = [{"id": "1TOF4edNJPjzyS8k57AstMlsVM4beU-jA", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Aaranya is an ultra-luxury residential high-rise project directly adjacent to Jnanabharathi Metro Station on Mysore Road. Featuring 3 & 4 BHK homes ranging from 2,117 to 2,944 sq. ft., it offers urban forest living.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1oDWSTtgs9jES4Ff0M5iH5CTh5nPtoWd6", "1A_vGhQfZZQiMCUbfNuQ5yUPTdqunzJvV", "1B91Yq_m4jezJ8DT7WLEKqWxbZpFuVYlM", "1YI8Vjbkg8xNfwBGrnZJzpliSbLzTmHvk", "1k7NcB1A1NHoyULSRsQx0ioPoVkb61vsy", "19Fajr93LNNLsadROgwd-NuEWryRaj_wy", "1obwgKlvXHuB17Nguz-CmkBGbo5oQ8g-7", "18mTFIA4TvpP52f4W-AJj9gKacimUJt1A"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,420 Sq.Ft.",
                "superBuilt": "2,117 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 3,16,00,000"
            },
            {
                "typ": "4 BHK Sky Villa",
                "carpet": "1,980 Sq.Ft.",
                "superBuilt": "2,944 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 4,40,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Jnanabharathi Metro Station",
                        "dist": "0.1 km",
                        "time": "1 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "Bengaluru University",
                        "dist": "0.5 km",
                        "time": "2 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Global Village Tech Park",
                        "dist": "3.5 km",
                        "time": "7 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.935000,77.502000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.935000,77.502000",
        "amenities": [
            {
                "name": "30,000 Sq.Ft. Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Forest Park & Trails",
                "icon": "fa-tree"
            },
            {
                "name": "24/7 Multi-Tier Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 61,
        "title": "Sattva Aqua Vista",
        "subtitle": "Exclusive 3 & 4 BHK Duplex Residences on Bannerghatta Road",
        "locationKey": "bannerghatta-road-bangalore",
        "locationName": "Bannerghatta Main Road, Near Arekere, South Bengaluru",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Luxury Duplex Apartments",
        "lat": 12.885,
        "lng": 77.598,
        "reraId": "PRM/KA/RERA/1251/310/PR/210318/004030",
        "priceDisplay": "₹2.90 Cr Onwards",
        "basePriceNum": 2.9,
        "statusTag": "Near Completion / Ready",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "2.8 Acres",
        "towers": "3 Towers (G + 19 Floors)",
        "totalUnits": "138 Units",
        "possession": "",
        "heroImage": "https://lh3.googleusercontent.com/d/1Mw6n-jXA6aYtptDzC50LvlQby5K_AvXY",
        "brochureUrl": "https://drive.google.com/file/d/1M12-N9gTTxcP2m0m0486Xs_sXCMrPo9R/view",
        "brochures": (() => {
            const files = [{"id": "1M12-N9gTTxcP2m0m0486Xs_sXCMrPo9R", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Aqua Vista is an exclusive high-rise development on Bannerghatta Main Road offering ultra-spacious 3 & 4 BHK duplex apartments with private terrace gardens and water features.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1Mw6n-jXA6aYtptDzC50LvlQby5K_AvXY", "1W8rjekT7i3mbDbDZFrH2caCgDy_Ix64q", "1aGBnmZXsQjDnxnk_Vums_7t1nu5affce", "1TaWau36v0lEHy5Vui5thoWP2w2hukkZy", "1YeJIwPuQ6CfMLLDp2bFAZZVUtQwbB_yW", "18WM7vRCN3jFBmmlDwFw-AMm463w0ufW0", "17g4ILqjGmy6vHhcrG1M8CZAtqF-CN14o", "1bpHS43Y_fKCo_KaPtwdVPVFWcCxwPx34"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Duplex Resale",
                "carpet": "1,450 Sq.Ft.",
                "superBuilt": "2,150 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 2,90,00,000"
            },
            {
                "typ": "4 BHK Duplex Penthouse",
                "carpet": "2,100 Sq.Ft.",
                "superBuilt": "3,100 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 4,20,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Kalena Agrahara Pink Line Metro",
                        "dist": "0.8 km",
                        "time": "2 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Royal Meenakshi Mall",
                        "dist": "1.2 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Fortis Bannerghatta Road",
                        "dist": "2.5 km",
                        "time": "6 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.885000,77.598000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.885000,77.598000",
        "amenities": [
            {
                "name": "Water-Themed Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Rooftop Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 62,
        "title": "Sattva Springs",
        "subtitle": "Ultra-Luxury 4 BHK Row Houses on Kanakapura Road",
        "locationKey": "kanakapura-road-bangalore",
        "locationName": "Kumbalgodu-Kanakapura Corridor, South Bengaluru",
        "bangaloreZone": "bangalore-south",
        "typeKey": "villa",
        "typeLabel": "Ultra-Luxury Independent Row Houses",
        "lat": 12.835,
        "lng": 77.535,
        "reraId": "PRM/KA/RERA/1251/310/PR/220315/004760",
        "priceDisplay": "₹4.10 Cr Onwards",
        "basePriceNum": 4.1,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "6.0 Acres",
        "towers": "Villa Community",
        "totalUnits": "66 Units",
        "possession": "December 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/18RFVpAgVbv6_d1ELsq05HiegNduNHMSL",
        "brochureUrl": "https://drive.google.com/file/d/1AxTlP-2It89m3jktEwrPILTk-XMubIX4/view",
        "brochures": (() => {
            const files = [{"id": "1AxTlP-2It89m3jktEwrPILTk-XMubIX4", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Springs is an ultra-luxury row house community off Kanakapura Road featuring 4 BHK triplex row villas with private gardens, personal elevator option, and natural springs water features.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["18RFVpAgVbv6_d1ELsq05HiegNduNHMSL", "1jr2f-1gGSUvJBsW4KHocwQ71zNMatfOM", "1_p9QqL5t84MjvzWyXFcqmRDv29j0Pq97", "1FZpke29uMJpplgQEir9hHZz1_arLvdED", "13rwiZJByzfm5us0jchAY9fYVHuGQgskk", "1hncaZfkvnfJCY5NSG3GqwXC2NeRidNgN", "1Z46i-xOkikq3n7S8QeX5qrkipRKbKT7P", "13e5V54j8pLVw3D6eQk_zSMtFJoLqwz0x", "19oYOiO8Iz2zLvZqskmjY2GAeMac34TL5", "1EYJhdNVRhMmGHZ5Ad3SUDdO7HiGgxfZQ", "1gw72czNEkHLZr8IZwdrfhYinG4oDD9DK", "1e7dFMS2wW1uwEjkIEYGloYL9rjSwk7IU", "1oRWsihTkf195U40HtoLI2V0D75qOWQvQ", "1gv3DBRqZRO0vztIaTDAokhEbz4Lf9-Pk"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "4 BHK Triplex Row House",
                "carpet": "2,600 Sq.Ft.",
                "superBuilt": "3,850 Sq.Ft.",
                "floorBand": "G + 2 Floors",
                "allInPrice": "₹ 4,10,00,000"
            },
            {
                "typ": "4 BHK Mansion Villa",
                "carpet": "3,200 Sq.Ft.",
                "superBuilt": "4,600 Sq.Ft.",
                "floorBand": "G + 2 Floors",
                "allInPrice": "₹ 5,20,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Silk Institute Metro Station",
                        "dist": "2.5 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Forum South Mall",
                        "dist": "7.5 km",
                        "time": "14 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.835000,77.535000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.835000,77.535000",
        "amenities": [
            {
                "name": "Springs Villa Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Heated Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Private Gardens",
                "icon": "fa-tree"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 63,
        "title": "Sattva La Vita",
        "subtitle": "Exclusive 4 BHK Row Houses off Hennur Road",
        "locationKey": "hennur-road-bangalore",
        "locationName": "Hennur Main Road Corridor, North-East Bengaluru",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "villa",
        "typeLabel": "Ultra-Luxury Row Houses",
        "lat": 13.062,
        "lng": 77.652,
        "reraId": "PRM/KA/RERA/1251/446/PR/220218/004715",
        "priceDisplay": "₹3.80 Cr Onwards",
        "basePriceNum": 3.8,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.0 Acres",
        "towers": "Villa Gated Community",
        "totalUnits": "63 Units",
        "possession": "June 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1b2yvsgF6u_01KTb5VgnsofLLkBgsON1m",
        "brochureUrl": "https://drive.google.com/file/d/1M9vKnE7F1e2p-PFA6j_dkMDL-2O02srF/view",
        "brochures": (() => {
            const files = [{"id": "1M9vKnE7F1e2p-PFA6j_dkMDL-2O02srF", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva La Vita is an exclusive gated row house community off Hennur Road featuring 63 triplex 4 BHK row houses with private backyards, terrace gardens, and dedicated club facilities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1b2yvsgF6u_01KTb5VgnsofLLkBgsON1m", "1E_D-j0trXy4Jw7XU2e53Pb5ueUgjCfvw", "1nWphtJUizlR9s6_IJ5CssNN21OlGv6y2", "14U6z7BoKTkDAMOOtusgiY8Gc3YQhaNh-", "1QLsceRScE1SCGdV3lcFZl_Hxm4YxUcP7", "1fQW0TBJUXOTh4ipHqaQNCs2CawSP3m9e", "1jDNaffnuiRegltwZ8RKbiDkeIeCEfzMD", "1WQym8kqAV4bBHgMxp7pSzlE3yIQ54JuN", "12KSJJ7fQlkvL5jDnK4soxU8DWZCugHk-", "1RJWnJf4H_EHTRp2R-lJLCPR9sBAOcI7b", "1jfkRBsl8DbJazmaGjpBK9AMNauvc-kAp", "1IF7hX1OcWWwvaNSDXXvskULoAoPmc_ZH", "1FzqmgfjAdhX5DK7EwkdLS4jL4APF2EFF", "1cg50C0k2mXWU5jMIIOvTFfl97Z2nOi9G", "1B85WNJKkAtZKkc7geS9hXalQfY0x3o6M", "1xohS2L5Zgg8lG_szZnKnlb9ABDOnSq5O", "1tXtMIprrdaIiU778Y-61salqADBgDkao", "1YXbzypmPRz7ZU0f4wiNfEkmuyYZgBiWm", "18YOf9MRYw6OC9J1MLTw6-uVDayF9qAQb", "1qXBGz4JpUSiIx_9p5uY1iDvj7EVNfSnu", "1CaI1JkLqkVlADbQAmzFZ7tjtNgMnG-CJ"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "4 BHK Triplex Row House",
                "carpet": "2,250 Sq.Ft.",
                "superBuilt": "3,260 Sq.Ft.",
                "floorBand": "G + 2 Floors",
                "allInPrice": "₹ 3,80,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Manyata Tech Park",
                        "dist": "6.5 km",
                        "time": "13 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "23.0 km",
                        "time": "28 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.062000,77.652000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.062000,77.652000",
        "amenities": [
            {
                "name": "Private Club & Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Landscaped Lawns",
                "icon": "fa-tree"
            },
            {
                "name": "Fitness Studio",
                "icon": "fa-dumbbell"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 64,
        "title": "Sattva Ekatra",
        "subtitle": "Premium Plotted Development on Doddaballapur Road",
        "locationKey": "doddaballapur-road-devanahalli-bangalore",
        "locationName": "Doddaballapur Main Road, Near Devanahalli Corridor, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "plot",
        "typeLabel": "Plotted Residential Township",
        "lat": 13.282,
        "lng": 77.542,
        "reraId": "PRM/KA/RERA/1250/303/PR/240318/006730",
        "priceDisplay": "₹81.00 Lakhs Onwards",
        "basePriceNum": 0.81,
        "statusTag": "New Launch / Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "25.0 Acres",
        "towers": "Plotted Master Layout",
        "totalUnits": "320 Plots",
        "possession": "March 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1aw9PNEqJHt3tfhC1zDbTSQnawra12SWS",
        "brochureUrl": "https://drive.google.com/file/d/1uouQQX5jxY14_HH4zmlU-YfnvQKx1jy2/view",
        "brochures": (() => {
            const files = [{"id": "1uouQQX5jxY14_HH4zmlU-YfnvQKx1jy2", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Ekatra is a modern plotted township development by Sattva on Doddaballapur Road near Devanahalli. Offering villa plots from 600 to 1,800 sq. ft., it features wide paved roads and underground cabling.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1aw9PNEqJHt3tfhC1zDbTSQnawra12SWS", "1AV8eI4tSbumyAvnckQl1HlDtsHJ5ZnRK", "1eP98ApYWnHk8DkaSc6f9JA_IioFwCQcv", "1zZbWVUP6nGr2hDPod8tvT5Et-5xdZEg0", "1JsD__e3V6vkDoLjOOj2rOEjlnyoiSWHY", "10__Ksyz3z_UfzTvGGMS7Jwj5uJhbOuPM", "1d3nbQ9Fp7N1uCY5OIuqDEfPl1iukrqtP", "1yAVihSD7g-v5i9W_HJiRiNeF-A9MYqdZ", "1HP-a8Z-wGNix01NINXJALNeDIUO0YUP0", "1I3EXHftKtBdLsWCm28phz36fH9OWYrvh", "1klrco-ATNoivr5eaOw4IU2lqlxDcuQ0Q", "1ChwEQgIkixSQm9oqhpACPFPZ3gzNx8iQ"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Villa Plot 600 Sq.Ft.",
                "carpet": "600 Sq.Ft.",
                "superBuilt": "600 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 81,00,000"
            },
            {
                "typ": "Villa Plot 1,200 Sq.Ft.",
                "carpet": "1,200 Sq.Ft.",
                "superBuilt": "1,200 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 1,62,00,000"
            },
            {
                "typ": "Villa Plot 1,800 Sq.Ft.",
                "carpet": "1,800 Sq.Ft.",
                "superBuilt": "1,800 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 2,43,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "15.0 km",
                        "time": "18 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB IT & Aerospace Park",
                        "dist": "12.0 km",
                        "time": "15 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.282000,77.542000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.282000,77.542000",
        "amenities": [
            {
                "name": "Ekatra Plotted Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Paved Avenues & Green Parks",
                "icon": "fa-tree"
            },
            {
                "name": "Underground Utilities",
                "icon": "fa-bolt"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 65,
        "title": "Sattva Bhumi",
        "subtitle": "Premium Plotted Township in Devanahalli",
        "locationKey": "devanahalli-north-bangalore",
        "locationName": "Devanahalli, Airport Corridor, North Bengaluru",
        "bangaloreZone": "bangalore-north",
        "typeKey": "plot",
        "typeLabel": "Plotted Residential Township",
        "lat": 13.242,
        "lng": 77.712,
        "reraId": "PRM/KA/RERA/1250/303/PR/241018/007150",
        "priceDisplay": "₹40.80 Lakhs Onwards",
        "basePriceNum": 0.41,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "19.38 Acres",
        "towers": "Plotted Layout",
        "totalUnits": "343 Plots",
        "possession": "December 2026",
        "heroImage": "https://lh3.googleusercontent.com/d/1nAZxHb5hfbfKgY_sgj3alczTpmbVb7h7",
        "brochureUrl": "https://drive.google.com/file/d/1NLBZlq-w1Ari_y5F3gFl-CNE9D2U_KhJ/view",
        "brochures": (() => {
            const files = [{"id": "1NLBZlq-w1Ari_y5F3gFl-CNE9D2U_KhJ", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Sattva Bhumi is a 19.38-acre luxury plotted township located in Devanahalli. Featuring 343 plots ranging from 600 to 1,800 sq. ft., it provides 49% open spaces, cricket pitches, and clubhouse amenities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1nAZxHb5hfbfKgY_sgj3alczTpmbVb7h7", "18Bidx16YJwCNoXVKU2S3C69IoSNSBpEk", "1hBPA73SsLoNCAeRbD-KfWbBnTK1RKNDw", "17WvoHlmTbnfyuDEPkxmO7s4wiRCIFwGj", "1HNu-DOhkpeBNpJ-nqjRqVJLTDJJDbiPM", "1O2rRHYovT9fb5Geh04aQlpJrx86DMzCu", "1bFCHjd3DUKGKfKunNna5lVlkyNFmwisQ"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Villa Plot 600 Sq.Ft.",
                "carpet": "600 Sq.Ft.",
                "superBuilt": "600 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 40,80,000"
            },
            {
                "typ": "Villa Plot 1,200 Sq.Ft.",
                "carpet": "1,200 Sq.Ft.",
                "superBuilt": "1,200 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 81,60,000"
            },
            {
                "typ": "Villa Plot 1,500 Sq.Ft.",
                "carpet": "1,500 Sq.Ft.",
                "superBuilt": "1,500 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 1,02,00,000"
            },
            {
                "typ": "Villa Plot 1,800 Sq.Ft.",
                "carpet": "1,800 Sq.Ft.",
                "superBuilt": "1,800 Sq.Ft.",
                "floorBand": "N/A",
                "allInPrice": "₹ 1,22,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "9.5 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Aerospace Park",
                        "dist": "8.0 km",
                        "time": "10 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.242000,77.712000&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.242000,77.712000",
        "amenities": [
            {
                "name": "Bhumi Township Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Cricket Pitch & Sports Turf",
                "icon": "fa-baseball-ball"
            },
            {
                "name": "Landscaped Green Avenues",
                "icon": "fa-tree"
            },
            {
                "name": "Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 66,
        "title": "Nikoo Homes 9",
        "subtitle": "Luxury Studio, 1, 2, 3 & 4 BHK Apartments in Bagaluru",
        "locationKey": "bagaluru-aerospace-park-bangalore",
        "locationName": "KIADB Aerospace Park, Bagaluru, North Bangalore",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.1492,
        "lng": 77.6745,
        "reraId": "PRM/KA/RERA/1251/309/PR/100926/008930",
        "priceDisplay": "₹85 Lakhs Onwards",
        "basePriceNum": 0.85,
        "statusTag": "New Launch",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "10 Acres",
        "towers": "5 Towers (2B + G + 25 Floors)",
        "totalUnits": "950 Units",
        "possession": "December 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1ApqBNa4cBICbBg6e3EwEkq7MSXajbhuq",
        "brochureUrl": "https://drive.google.com/file/d/18Y0ON8z6rAccLbx-MGnDLmFRlYUxwMQa/view",
        "brochures": (() => {
            const files = [{"id": "18Y0ON8z6rAccLbx-MGnDLmFRlYUxwMQa", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Nikoo Homes 9 by Bhartiya Urban is a luxury residential enclave situated in KIADB Aerospace Park, Bagaluru. Spread across 10 acres, the project features 5 high-rise towers offering studio, 1, 2, 3, and 4 BHK residences with expansive green views, thoughtfully planned amenities, and seamless connectivity to the Airport and tech corridors.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1ApqBNa4cBICbBg6e3EwEkq7MSXajbhuq", "1awucgeE3eALKXhNFn2wYQHZAZrLT0iz9", "1WC4dFx4EPf3FMFEt-tLN0VIcOxEm4szT", "15yj98J6zI5Q0Qy9U9UzM0C97R1TFBvyQ", "1mrvTeiYG-41iiph6zoNhIO5lItaLXmZm", "1josauwd7K9ppiOHubfAhfSc1FOTsvhIO", "1nQNEZ7JPpBFUl8_2dPb4VK_E9I9kz5Gn", "12GTQs52MbDaCwkSRni_f_JNyVCagEmOm", "1Vn-xOFfwzzjjFMa6lTXqu6TRmXZBeMc4"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Studio",
                "carpet": "450 Sq.Ft.",
                "superBuilt": "685 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 85,00,000"
            },
            {
                "typ": "1 BHK",
                "carpet": "650 Sq.Ft.",
                "superBuilt": "985 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,20,00,000"
            },
            {
                "typ": "2 BHK",
                "carpet": "850 Sq.Ft.",
                "superBuilt": "1,280 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,55,00,000"
            },
            {
                "typ": "3 BHK",
                "carpet": "1,250 Sq.Ft.",
                "superBuilt": "1,880 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,25,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "12.5 km",
                        "time": "15 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB Aerospace Park",
                        "dist": "1.5 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Bagaluru Cross Metro Station",
                        "dist": "8.0 km",
                        "time": "12 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.149200,77.674500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.149200,77.674500",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multipurpose Sports Court",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "Children's Play Zone",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 67,
        "title": "Nikoo Homes 8",
        "subtitle": "Luxury Studio, 1, 2, 3 & 4 BHK Homes & Lofts in Thanisandra",
        "locationKey": "thanisandra-main-road-bangalore",
        "locationName": "Bellahalli, Thanisandra Main Road, North Bangalore",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.0954,
        "lng": 77.6382,
        "reraId": "PRM/KA/RERA/1251/309/PR/070526/008628",
        "priceDisplay": "₹93 Lakhs Onwards",
        "basePriceNum": 0.93,
        "statusTag": "New Launch",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "12 Acres",
        "towers": "6 Towers (2B + G + 16/24 Floors)",
        "totalUnits": "1,010 Units",
        "possession": "December 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1Jt5SbD19ZEEhp2CwCnpFl-PIrwa9S-j9",
        "brochureUrl": "https://drive.google.com/file/d/1E27i_ylhc_k7_sqCEWb3MihXNO4xCYdA/view",
        "brochures": (() => {
            const files = [{"id": "1E27i_ylhc_k7_sqCEWb3MihXNO4xCYdA", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Nikoo Homes 8 is a contemporary high-rise development by Bhartiya Urban located at Bellahalli, Thanisandra Main Road. Spanning 12 acres, it offers modern studio, 1, 2, 3, 4 BHK homes and exclusive lofts with smart layouts, lifestyle amenities, and prime connectivity to Manyata Tech Park.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1Jt5SbD19ZEEhp2CwCnpFl-PIrwa9S-j9", "1uXIXmOIxtLEPv0-YgAMs8uhkT-t1jVIC", "101oVwFwJOmyRawBzEpfrKpMl4_OiuZSA", "1duY9lp3kS1WHxUOHD0pJPhr1T73OXMNP", "1x_0S_r5I2noykl4jAljyww-1u3fqMchj", "1fFm4TImRsKVjHMEOd-3a-vdh8zwWDyTJ", "1lCDRP1oxJxHyom5OKNDYAuZMzOgikwnd", "1qLMGbAt-C3yQzKa5pouCHoSElNpHaj8Q", "16kLN1te2mMRTzmB7q7IlAuJ5WTiSk2dL"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 Bed (786 Sq.Ft.)",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "₹ 93,00,000"
            },
            {
                "typ": "1 Bed + Study (1,088 Sq.Ft.)",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "₹ 1,31,00,000"
            },
            {
                "typ": "2 Bed (1,165 Sq.Ft.)",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "₹ 1,40,00,000"
            },
            {
                "typ": "3 Bed (1,730 Sq.Ft.)",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "₹ 2,00,00,000"
            },
            {
                "typ": "Loft 3 BHK Duplex (2,132 Sq.Ft.)",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "₹ 2,59,00,000"
            },
            {
                "typ": "4 Bed (2,506 Sq.Ft.)",
                "carpet": "",
                "superBuilt": "",
                "floorBand": "",
                "allInPrice": "₹ 2,94,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Manyata Tech Park",
                        "dist": "5.5 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Thanisandra Metro Station",
                        "dist": "3.5 km",
                        "time": "7 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Bhartiya Mall of Centre",
                        "dist": "2.0 km",
                        "time": "4 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "22.0 km",
                        "time": "25 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.095400,77.638200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.095400,77.638200",
        "amenities": [
            {
                "name": "The Club at Nikoo",
                "icon": "fa-building"
            },
            {
                "name": "Sky Lounge & Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "State-of-the-art Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Badminton & Tennis Courts",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Co-working Spaces",
                "icon": "fa-laptop"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 68,
        "title": "Nikoo Homes 7 (Bhartiya Garden Estate)",
        "subtitle": "Premium 1, 2, 3 & 4 BHK Apartments & Villaments on Airport Road",
        "locationKey": "sadahalli-devanahalli-bangalore",
        "locationName": "Sadahalli Main Road, Devanahalli, North Bangalore",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.2145,
        "lng": 77.6512,
        "reraId": "PRM/KA/RERA/1251/472/PR/260825/008038",
        "priceDisplay": "₹89 Lakhs Onwards",
        "basePriceNum": 0.89,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "29 Acres",
        "towers": "12 Towers (2B + G + 22 Floors)",
        "totalUnits": "1,800 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1IEogYwHicIaJFVkzmDkaJ75WDmqZWcNC",
        "brochureUrl": "https://drive.google.com/file/d/1nwfuR-Pwhkm-iCenxnA-8aygPxTmmCGx/view",
        "brochures": (() => {
            const files = [{"id": "1nwfuR-Pwhkm-iCenxnA-8aygPxTmmCGx", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Nikoo Homes 7 (Bhartiya Garden Estate) is an expansive 29-acre garden township by Bhartiya Urban on Sadahalli Main Road, Devanahalli. Offering 1, 2, 3, and 4 BHK residences and villaments surrounded by nature, it features extensive open spaces and quick access to Kempegowda International Airport.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1IEogYwHicIaJFVkzmDkaJ75WDmqZWcNC", "1jnRBhrJyhsTWwCLvjCLSOvjIvVmPBiIi", "1Xi9sYGKMNnWkPfFtqceyzY8jLWxIC1Bd", "11DOS-06RAnmw_D0ma_5dbrnbMvmg7HpC", "10DKBPxuUCdD2y-MB9OmJzd7E_Fayv8-8", "1Lf3MhDoTeaFjkHGwe4F5sayPH9XiAvkI", "1orD1RempWTHZyYds2x635m9tvQ7-M-Yw", "18lPxlaad8iat2jyBwE8e0WsJzUV6CY8F"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "1 BHK Apartment",
                "carpet": "450 Sq.Ft.",
                "superBuilt": "680 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 89,00,000"
            },
            {
                "typ": "2 BHK Apartment",
                "carpet": "760 Sq.Ft.",
                "superBuilt": "1,140 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,45,00,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,120 Sq.Ft.",
                "superBuilt": "1,680 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,15,00,000"
            },
            {
                "typ": "4 BHK Villament",
                "carpet": "1,750 Sq.Ft.",
                "superBuilt": "2,620 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 3,35,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "8.0 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB IT Park",
                        "dist": "7.0 km",
                        "time": "9 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Airport Metro Station",
                        "dist": "6.5 km",
                        "time": "8 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.214500,77.651200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.214500,77.651200",
        "amenities": [
            {
                "name": "Garden Estate Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Resort Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Organic Farming Decks",
                "icon": "fa-leaf"
            },
            {
                "name": "Amphitheatre",
                "icon": "fa-theater-masks"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 69,
        "title": "Nikoo Homes V (Phase 2)",
        "subtitle": "Integrated Township Studio, 1, 2, 3 & 4 BHK Homes at Bhartiya City",
        "locationKey": "bhartiya-city-thanisandra-bangalore",
        "locationName": "Bhartiya City, Thanisandra Main Road, North Bangalore",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.0845,
        "lng": 77.6368,
        "reraId": "PRM/KA/RERA/1251/309/PR/271123/006444",
        "priceDisplay": "₹1.25 Cr Onwards",
        "basePriceNum": 1.25,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "14.5 Acres",
        "towers": "8 Towers (2B + G + 33 Floors)",
        "totalUnits": "1,300 Units",
        "possession": "December 2028",
        "heroImage": "https://lh3.googleusercontent.com/d/12PwoJqxxF9feSgwf4BqK9wU7Nfhy-gF2",
        "brochureUrl": "https://drive.google.com/file/d/1ol-iflAGtngvkib9jyHvd0Gz-1HTHlwM/view",
        "brochures": (() => {
            const files = [{"id": "1ol-iflAGtngvkib9jyHvd0Gz-1HTHlwM", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "Nikoo Homes V (Phase 2) is a premier residential cluster situated within the 125-acre integrated township of Bhartiya City on Thanisandra Main Road. Rising 33 storeys high across 8 towers, it features studio to 4 BHK apartments with integrated urban conveniences and vibrant community amenities.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["12PwoJqxxF9feSgwf4BqK9wU7Nfhy-gF2", "19ECnHM3FOWj4HqolqWXrxviwaKjaYlBw", "1GZ0aqVDNkNe4_cSTvshLQNiGSECh-OdF", "10YW3JLqRe2ESEiU7z0dhQh-qDLOR0RDL", "1105Qr097quVwV-MEbzidxcnmQPfGDcFQ", "1cIMM3F767em4m5E1D83jR_oHxjbw3IdQ", "1GidupeSRFJTfUE03qPFh4t1ievEwj2J3", "1AAmF0BdLHm27S8BL_NtAe3OTAYgCPYAW", "1juKBrnWfvNTJykS3tveZRDxH5dUUv2IX", "1YRAXyqpXQa4rfT0f-m3nyQzzFdcACK_7", "18yTiFQUg0Y-_7gzY_ofCrpF8RzkKGWar", "1vkHq_SyIAmXWQjuM-uOnay4RClKu4DI2", "1r_OXpfMIuvXaey1HgCEBdV5jPS76kUbf", "1VZ0n-H2tSEHSPvoCYDI9qjLVVcB4T40w", "1sJHs9Aex--aWWNP4gwqKonPxSEhE2wgN", "1pIkVM-wK2XCwhAVctnjtPWcR2-lAiNaa", "1H58oOb0hbLJ6jmQpm-9h5-Z2ciZ0XQNU", "1lIkzDg_FCFSefA9yWyDWr2ymr5uXNPQC", "1Ya8J8MeCXnRY4X4eibNdnDws1Rp8O0BM", "15JGFQZidHVYaGj_-fDueCU5cDifSopPH", "1rwpKPGyJc-Upalez1qFDUOC7qBKzQQQH", "1T7vMEY2HC0NGGOblzb17GTXwTLfWZKGn"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "Studio",
                "carpet": "430 Sq.Ft.",
                "superBuilt": "650 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,25,00,000"
            },
            {
                "typ": "2 BHK",
                "carpet": "760 Sq.Ft.",
                "superBuilt": "1,145 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,75,00,000"
            },
            {
                "typ": "3 BHK",
                "carpet": "1,150 Sq.Ft.",
                "superBuilt": "1,725 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,65,00,000"
            },
            {
                "typ": "4 BHK",
                "carpet": "1,600 Sq.Ft.",
                "superBuilt": "2,400 Sq.Ft.",
                "floorBand": "Top Floors",
                "allInPrice": "₹ 3,68,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Manyata Tech Park",
                        "dist": "4.5 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Bhartiya Mall of Centre",
                        "dist": "0.5 km",
                        "time": "2 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Thanisandra Metro Station",
                        "dist": "3.0 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "23.0 km",
                        "time": "25 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.084500,77.636800&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.084500,77.636800",
        "amenities": [
            {
                "name": "Bhartiya City Central Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Squash & Badminton",
                "icon": "fa-table-tennis"
            },
            {
                "name": "Rooftop Sky Gardens",
                "icon": "fa-tree"
            },
            {
                "name": "24/7 Gated Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 70,
        "title": "DS MAX SkySampurn",
        "subtitle": "Premium 2 & 3 BHK Apartments in Varthur",
        "locationKey": "varthur-whitefield-bangalore",
        "locationName": "Varthur, Near Prestige Tech Forest, East Bangalore",
        "bangaloreZone": "bangalore-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9412,
        "lng": 77.7525,
        "reraId": "PRM/KA/RERA/1250/304/PR/270726/008848",
        "priceDisplay": "₹86.83 Lakhs Onwards",
        "basePriceNum": 0.87,
        "statusTag": "New Launch",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "4.62 Acres",
        "towers": "4 Towers (2B + G + 16 Floors)",
        "totalUnits": "615 Units",
        "possession": "June 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1okynVq1d2DZKtl1BgDiK0uRekHl5eFx6",
        "brochureUrl": "https://drive.google.com/file/d/1A_50-kdg4iJn-a4AGBzu9EHn2lEuWhb9/view",
        "brochures": (() => {
            const files = [{"id": "1A_50-kdg4iJn-a4AGBzu9EHn2lEuWhb9", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS MAX SkySampurn is a premium high-rise residential enclave located in Varthur, near Prestige Tech Forest, East Bangalore. Spanning 4.62 acres across 4 towers, it offers finely crafted 2 & 3 BHK apartments with contemporary amenities and excellent connectivity to Whitefield IT corridors.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1okynVq1d2DZKtl1BgDiK0uRekHl5eFx6", "1J5gp8fFc1g2zA0QW9V5b3Y_pEcTlriX8", "1BXU_Tqz926yKKR01tID-6z16-1P3X9Px", "1CxebJ6cg0_qyjBSleHAjt0998PxZlK7D"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "680 Sq.Ft.",
                "superBuilt": "1,020 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 86,83,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "980 Sq.Ft.",
                "superBuilt": "1,470 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,25,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Whitefield",
                        "dist": "4.5 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Varthur Metro Station",
                        "dist": "2.5 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Nexus Whitefield",
                        "dist": "3.5 km",
                        "time": "10 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.941200,77.752500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.941200,77.752500",
        "amenities": [
            {
                "name": "Sky Club",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Children's Play Arena",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 71,
        "title": "DS MAX Sky Sukhino",
        "subtitle": "Modern 2 & 3 BHK Apartments on Magadi Road",
        "locationKey": "magadi-road-tavarekere-bangalore",
        "locationName": "Magadi Road, Near NICE Road Toll, West Bangalore",
        "bangaloreZone": "bangalore-west",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9685,
        "lng": 77.4562,
        "reraId": "PRM/KA/RERA/1251/310/PR/150526/008651",
        "priceDisplay": "₹89.49 Lakhs Onwards",
        "basePriceNum": 0.8949,
        "statusTag": "New Launch",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.5 Acres",
        "towers": "3 Towers (2B + G + 14 Floors)",
        "totalUnits": "420 Units",
        "possession": "March 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1GQg0gYhUaB5XcBOvzlqn2BYkmlJ2QH_e",
        "brochureUrl": "https://drive.google.com/file/d/1ur1kAGSVPIOnIhpk-IZhbRXY0Zrh0VC4/view",
        "brochures": (() => {
            const files = [{"id": "1ur1kAGSVPIOnIhpk-IZhbRXY0Zrh0VC4", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS MAX Sky Sukhino is an upscale residential project situated on Magadi Road near NICE Road Toll, West Bangalore. Set over 3.5 acres, it comprises 3 high-rise towers offering well-designed 2 & 3 BHK homes equipped with lifestyle amenities and swift highway connectivity.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1GQg0gYhUaB5XcBOvzlqn2BYkmlJ2QH_e", "1E5lI970UitpOmYh0-Z1AyYhD0VyFAZTU", "1ymHeZdBsKkF66BmwSHnOeASSlPDFeckt", "1SwK1a9g_5H7tEIEvfw_nCtK-ozGUsJiE", "1-5Ffsv7ocdDuiPk9uR9se-MBlfn_GTkY", "1ZctboR19JLa0a24B_S_rK6z35zbzz-MY"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "650 Sq.Ft.",
                "superBuilt": "975 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 78,45,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "920 Sq.Ft.",
                "superBuilt": "1,380 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,11,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Magadi Road Metro",
                        "dist": "6.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Expressway & Highways",
                "icon": "fa-road",
                "items": [
                    {
                        "name": "NICE Ring Road Junction",
                        "dist": "1.0 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "GT World Mall",
                        "dist": "9.0 km",
                        "time": "18 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.968500,77.456200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.968500,77.456200",
        "amenities": [
            {
                "name": "Modern Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Jogging Path",
                "icon": "fa-running"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 72,
        "title": "DS MAX Sky Sampadha",
        "subtitle": "Luxury 2 & 3 BHK Apartments on Hosur Road",
        "locationKey": "hosur-road-chandapura-bangalore",
        "locationName": "Hosur Road, Near Electronic City, South Bangalore",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.8015,
        "lng": 77.7042,
        "reraId": "PRM/KA/RERA/1251/308/PR/100126/008390",
        "priceDisplay": "₹72.36 Lakhs Onwards",
        "basePriceNum": 0.72,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.2 Acres",
        "towers": "3 Towers (2B + G + 14 Floors)",
        "totalUnits": "390 Units",
        "possession": "October 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1-0pKA-2FKWfyX4bt_ewbQXL3o_clC99A",
        "brochureUrl": "https://drive.google.com/file/d/1GjkxSvrrnX12MzqgHMQmF-GIdRITM8rI/view",
        "brochures": (() => {
            const files = [{"id": "1GjkxSvrrnX12MzqgHMQmF-GIdRITM8rI", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS MAX Sky Sampadha is a luxury residential development situated on Hosur Road near Electronic City. Spread across 3.2 acres with 3 towers, it features stylish 2 and 3 BHK residences with comprehensive recreational facilities and seamless access to South Bangalore tech corridors.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1-0pKA-2FKWfyX4bt_ewbQXL3o_clC99A", "1oGlcM6aEbgNVu0mgcm8C0SvifVrZkTNF", "1r0JkPYo_-2loMkVSgHALOUky3pdaOiLh", "1GfbGswdDwaOWGq0B32HoVHBxZUe8Bsu3", "1ne2y7jQZHbv3exBp4_0ynclcCV1E3NuH", "1d7lR9vsOC695qTV7uUUu-hp4hBrlaqGh", "1CJt_iomjeqtt6s2YhIQ4pzZsahNtucYM", "1xs6TqXNzvKIhi_aCZFwoP2cSGrCkoQ_J", "1tSsp-ksksP2UGluVPK5GxxEXqOUWbqu2", "1Mj0HyJbavOp4F2OntEDxD307utFNoAfn", "1xoVBAv4h6jHrjEMdl2oqlbAvVrzoad8-"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "620 Sq.Ft.",
                "superBuilt": "930 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 72,36,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "890 Sq.Ft.",
                "superBuilt": "1,335 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,04,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 2",
                        "dist": "4.5 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Bommasandra Metro Station",
                        "dist": "3.0 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Narayana Health City",
                        "dist": "2.5 km",
                        "time": "5 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.801500,77.704200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.801500,77.704200",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Children's Play Zone",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 73,
        "title": "DS MAX Spoorthi Nest",
        "subtitle": "Affordable Luxury 2 & 3 BHK Apartments on Sarjapur-Attibele Road",
        "locationKey": "sarjapur-attibele-road-bangalore",
        "locationName": "Sarjapura - Attibele Road, East Bangalore",
        "bangaloreZone": "bangalore-south-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.8152,
        "lng": 77.7785,
        "reraId": "PRM/KA/RERA/1251/308/PR/121225/008312",
        "priceDisplay": "₹69.96 Lakhs Onwards",
        "basePriceNum": 0.7,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "2.5 Acres",
        "towers": "2 Towers (2B + G + 14 Floors)",
        "totalUnits": "310 Units",
        "possession": "December 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1k0qyDzVoT2AalJ7EWcX7YosyGlZVQxMs",
        "brochureUrl": "https://drive.google.com/file/d/1n2tucx9cziLQaoVqjevt67HBofEMsZIY/view",
        "brochures": (() => {
            const files = [{"id": "1n2tucx9cziLQaoVqjevt67HBofEMsZIY", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS MAX Spoorthi Nest offers affordable luxury 2 & 3 BHK homes located on Sarjapura - Attibele Road. With 2 high-rise towers spread over 2.5 acres, it provides modern architecture, green surroundings, and great connectivity to Sarjapur IT parks and Electronic City.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1k0qyDzVoT2AalJ7EWcX7YosyGlZVQxMs", "1N3zxMHEgXMX-aznOYWnWvl71sT2m_Bow", "1s5zTWpgkqDzBPuSSltruKNyqdaOkH41x", "1X6qlJiZOjqM7QHqhhBxB6fFGV9riz1v9", "1coKE63-bSdhOp2c7APZZwBRnKYHbgVc0"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "610 Sq.Ft.",
                "superBuilt": "915 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 69,96,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "860 Sq.Ft.",
                "superBuilt": "1,290 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 98,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Sarjapur IT Corridor",
                        "dist": "5.0 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Industrial Hubs",
                "icon": "fa-industry",
                "items": [
                    {
                        "name": "Attibele Industrial Area",
                        "dist": "4.0 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "D-Mart Sarjapur",
                        "dist": "6.5 km",
                        "time": "12 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.815200,77.778500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.815200,77.778500",
        "amenities": [
            {
                "name": "Resident Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Health Club",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Landscaped Gardens",
                "icon": "fa-tree"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 74,
        "title": "DS Max Sky Shlokam",
        "subtitle": "Premium 2 & 3 BHK Apartments on International Airport Road",
        "locationKey": "airport-road-yerthiganahalli-bangalore",
        "locationName": "International Airport Road, Yerthiganahalli, North Bangalore",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.1755,
        "lng": 77.6321,
        "reraId": "PRM/KA/RERA/1251/472/PR/200326/008540",
        "priceDisplay": "₹92.70 Lakhs Onwards",
        "basePriceNum": 0.93,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.1 Acres",
        "towers": "3 Towers (2B + G + 14 Floors)",
        "totalUnits": "360 Units",
        "possession": "March 2031",
        "heroImage": "https://lh3.googleusercontent.com/d/1Ugg7wgyY0qEt1Kj5KxmGVjAkKbTKQDeb",
        "brochureUrl": "https://drive.google.com/file/d/1g6MQ4iswOvHbmJkhowmAdHmhWkXwbv1c/view",
        "brochures": (() => {
            const files = [{"id": "1g6MQ4iswOvHbmJkhowmAdHmhWkXwbv1c", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sky Shlokam is a premier high-rise residential complex located on International Airport Road in Yerthiganahalli. Spanning 3.1 acres with 3 towers, it features elegantly designed 2 and 3 BHK residences with world-class amenities and rapid airport access.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1Ugg7wgyY0qEt1Kj5KxmGVjAkKbTKQDeb", "10w8WDQocxHGW-rbTHb3yMIzdVzMz3PK5", "1ovGmddx-8vj7PfXP0C17gMQtd8EfY4Ux", "14K_pVJPlU3DRlk3RugRrApDBSV_qJTFK", "1_EZWZmHfe91m-ytgcG4OljgS5dcj4_EL", "1-8o0sfT-LS5wKezHXLtTsjDlHYJtXxCf"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "690 Sq.Ft.",
                "superBuilt": "1,035 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 92,70,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "960 Sq.Ft.",
                "superBuilt": "1,440 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,29,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "9.0 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Upcoming Airport Metro Station",
                        "dist": "3.0 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "KIADB IT Park",
                        "dist": "5.5 km",
                        "time": "8 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.175500,77.632100&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.175500,77.632100",
        "amenities": [
            {
                "name": "Grand Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Rooftop Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Modern Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Children's Play Park",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 75,
        "title": "DS Max Sky Stanza",
        "subtitle": "Contemporary 2 & 3 BHK Apartments in Jigani",
        "locationKey": "jigani-apc-circle-bangalore",
        "locationName": "Jigani, Near APC Circle, South Bangalore",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.7845,
        "lng": 77.6412,
        "reraId": "PRM/KA/RERA/1251/308/PR/051125/008245",
        "priceDisplay": "₹64.29 Lakhs Onwards",
        "basePriceNum": 0.64,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "2.8 Acres",
        "towers": "3 Towers (2B + G + 14 Floors)",
        "totalUnits": "340 Units",
        "possession": "October 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1hLm-ZC1O8qgK3VL5VSOUtfp-dngjcrnj",
        "brochureUrl": "https://drive.google.com/file/d/1ZSYkQYyq_BaaaM3Oyscs9SprrYDi4eid/view",
        "brochures": (() => {
            const files = [{"id": "1ZSYkQYyq_BaaaM3Oyscs9SprrYDi4eid", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sky Stanza provides contemporary 2 & 3 BHK homes located near APC Circle in Jigani, South Bangalore. Spread over 2.8 acres across 3 towers, it delivers serene living paired with sports courts, clubhouse leisure, and proximity to Electronic City and Jigani Industrial Hub.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1hLm-ZC1O8qgK3VL5VSOUtfp-dngjcrnj", "16AAaLaUKa5_f-DL2rkloEynoML-cjgEa", "1q7v85GLqvTZt-R03pmMwMGZATh8mk6vZ", "114CCpIMBalWX0YGwBRqH9NdQ99cQB9T1", "1E5pUMt3NQCzBsuEWs0orf0CPgcLyJvGE", "15M5LkN9CSNeydTgXbqramPEaUkJfUdGr", "1FErIi0mym4p6LlbjoIw1tvZHTbn5ghmM"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "590 Sq.Ft.",
                "superBuilt": "885 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 64,29,00,000? NO! 64,29,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 1",
                        "dist": "6.5 km",
                        "time": "14 mins"
                    }
                ]
            },
            {
                "category": "Industrial Hubs",
                "icon": "fa-industry",
                "items": [
                    {
                        "name": "Jigani Industrial Area",
                        "dist": "1.0 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Narayana Health City",
                        "dist": "7.0 km",
                        "time": "15 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.784500,77.641200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.784500,77.641200",
        "amenities": [
            {
                "name": "Sky Stanza Club",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Badminton Court",
                "icon": "fa-table-tennis"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 76,
        "title": "DS Max Swastika",
        "subtitle": "Spacious 3 BHK Apartments in Hennur",
        "locationKey": "hennur-doddagubbi-bangalore",
        "locationName": "Hennur Main Road, Near Decathlon, North Bangalore",
        "bangaloreZone": "bangalore-north-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.0685,
        "lng": 77.6582,
        "reraId": "PRM/KA/RERA/1251/446/PR/140324/006712",
        "priceDisplay": "₹98.77 Lakhs Onwards",
        "basePriceNum": 0.9877,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "2.2 Acres",
        "towers": "2 Towers (2B + G + 14 Floors)",
        "totalUnits": "260 Units",
        "possession": "March 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1nTAPNHRwDWwWmw-g4yEQpLoT05H_3gwZ",
        "brochureUrl": "https://drive.google.com/file/d/1uJyKYWn39hMqZ0Tjw1ldpWpGqOjP728U/view",
        "brochures": (() => {
            const files = [{"id": "1uJyKYWn39hMqZ0Tjw1ldpWpGqOjP728U", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Swastika is a high-rise residential community offering spacious 3 BHK residences on Hennur Main Road near Decathlon. Spanning 2.2 acres across 2 towers, it combines tranquil living with easy connectivity to Manyata Tech Park and Kempegowda International Airport.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1nTAPNHRwDWwWmw-g4yEQpLoT05H_3gwZ", "1ZLAv7Eh2tbCeHxv4yNPvFkbZppBZ8msl", "1L7GHpkN4ub1-SllthUzWuMTVnqCJuaG3", "1hYCWUJTrmKreQ8goI7_jAJpXSYvCY1C1", "1iE9K9eeofEisRPUXdx2gAe_DjURpDoZS", "1YC5VGtoxa5V6N57q_rYHVyGSDmK_Nxk4", "1uyRupqAWyP-ua1sY2yvgCK6er4S_rXl2"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Apartment",
                "carpet": "890 Sq.Ft.",
                "superBuilt": "1,335 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 74,76,000"
            },
            {
                "typ": "3 BHK Luxury Suite",
                "carpet": "1,020 Sq.Ft.",
                "superBuilt": "1,530 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 85,50,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Manyata Tech Park",
                        "dist": "5.0 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Decathlon Hennur",
                        "dist": "0.8 km",
                        "time": "2 mins"
                    }
                ]
            },
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "21.0 km",
                        "time": "26 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.068500,77.658200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.068500,77.658200",
        "amenities": [
            {
                "name": "Swastika Resident Club",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Children's Play Deck",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 77,
        "title": "DS Max Sky Fields",
        "subtitle": "Luxury 2 & 3 BHK Apartments on Soukya Road, Whitefield",
        "locationKey": "soukya-road-whitefield-bangalore",
        "locationName": "Soukya Road, Whitefield, East Bangalore",
        "bangaloreZone": "bangalore-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9845,
        "lng": 77.7912,
        "reraId": "PRM/KA/RERA/1250/304/PR/180925/008105",
        "priceDisplay": "₹92.47 Lakhs Onwards",
        "basePriceNum": 0.92,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.4 Acres",
        "towers": "3 Towers (2B + G + 14 Floors)",
        "totalUnits": "410 Units",
        "possession": "September 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/177BWScfiSFlrCxfAsc-Jy_Rkohnte3Mc",
        "brochureUrl": "https://drive.google.com/file/d/1LnEaQcAGb8CO74-upD8cBnbz4FxxqGYA/view",
        "brochures": (() => {
            const files = [{"id": "1LnEaQcAGb8CO74-upD8cBnbz4FxxqGYA", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sky Fields offers luxury 2 & 3 BHK residences on Soukya Road, Whitefield. Spread across 3.4 acres with 3 high-rise towers, it combines serene living with modern conveniences, smart floor layouts, and prime access to Kadugodi Metro Station and IT hubs.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["177BWScfiSFlrCxfAsc-Jy_Rkohnte3Mc", "13JQwbqPeljuYKfCPIzCA_gR1dUmlD5ZQ", "1m4KFGtHysQGdwUNiCerZdUEx6sIjnE3P", "1mLiNu6FHTXIgAFIrQ_3Q-ZWHrHUu1OeS", "1svpF195GBIMOzY050HRAkQai-dOmtYPz", "1EjTMgKXdzQMN2TznLdGsSOQFGotte4E2"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "710 Sq.Ft.",
                "superBuilt": "1,065 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 92,47,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "980 Sq.Ft.",
                "superBuilt": "1,470 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,28,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Kadugodi Metro Station",
                        "dist": "4.0 km",
                        "time": "9 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Whitefield",
                        "dist": "6.0 km",
                        "time": "14 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Nexus Whitefield",
                        "dist": "5.5 km",
                        "time": "12 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.984500,77.791200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.984500,77.791200",
        "amenities": [
            {
                "name": "Sky Fields Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Infinity Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Jogging Path",
                "icon": "fa-running"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 78,
        "title": "DS Max Sky Sisira",
        "subtitle": "Elegant 2 & 3 BHK Apartments in Rajanukunte, Yelahanka",
        "locationKey": "rajanukunte-yelahanka-bangalore",
        "locationName": "Rajanukunte, Yelahanka, North Bangalore",
        "bangaloreZone": "bangalore-north",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.1682,
        "lng": 77.5625,
        "reraId": "PRM/KA/RERA/1251/472/PR/220925/008118",
        "priceDisplay": "₹71.00 Lakhs Onwards",
        "basePriceNum": 0.71,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "2.9 Acres",
        "towers": "3 Towers (2B + G + 14 Floors)",
        "totalUnits": "350 Units",
        "possession": "September 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1DV9JP4DdhU3GeUkiMmOv9MY3hsOeoeU6",
        "brochureUrl": "https://drive.google.com/file/d/1UUAa7sIokzea1XXtrk777IoUIhdAuL1L/view",
        "brochures": (() => {
            const files = [{"id": "1UUAa7sIokzea1XXtrk777IoUIhdAuL1L", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sky Sisira is an elegant residential community located in Rajanukunte, Yelahanka corridor. Spread over 2.9 acres across 3 towers, it features well-planned 2 and 3 BHK apartments with green landscaped zones, modern recreation facilities, and smooth airport connectivity.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1DV9JP4DdhU3GeUkiMmOv9MY3hsOeoeU6", "1f5bpAWH1L0BcMZ2xQ9OzNPet-e0sWpof", "1aEl3pmpzp9rcNIEMPjIZS78UfWwxzTHG", "1DGQ4DBR2rGplgvGb_byNA6dvw8sX_ncr"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "630 Sq.Ft.",
                "superBuilt": "945 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 71,00,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "880 Sq.Ft.",
                "superBuilt": "1,320 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 99,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transport Hubs",
                "icon": "fa-plane",
                "items": [
                    {
                        "name": "Kempegowda International Airport",
                        "dist": "18.0 km",
                        "time": "22 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Rajanukunte Railway Station",
                        "dist": "1.5 km",
                        "time": "4 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "BMSIT Yelahanka",
                        "dist": "5.0 km",
                        "time": "10 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.168200,77.562500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.168200,77.562500",
        "amenities": [
            {
                "name": "Sisira Resident Club",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Modern Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Children's Play Park",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 79,
        "title": "DS Max Sky Blossom",
        "subtitle": "Super-Luxurious 2 & 3 BHK Apartments in Begur",
        "locationKey": "begur-road-bangalore",
        "locationName": "Begur, Near Silk Board, South Bangalore",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.8812,
        "lng": 77.6285,
        "reraId": "PRM/KA/RERA/1251/308/PR/150224/006625",
        "priceDisplay": "₹94.92 Lakhs Onwards",
        "basePriceNum": 0.95,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "3.6 Acres",
        "towers": "3 Towers (2B + G + 14 Floors)",
        "totalUnits": "440 Units",
        "possession": "February 2029",
        "heroImage": "https://lh3.googleusercontent.com/d/1n1OBX_bNP-zKZP4BFTv7_YZIEPxBnLoF",
        "brochureUrl": "https://drive.google.com/file/d/1qSAUKa51Zp-y6vHujYDAoR3r3RtIP4US/view",
        "brochures": (() => {
            const files = [{"id": "1qSAUKa51Zp-y6vHujYDAoR3r3RtIP4US", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sky Blossom is a super-luxurious residential project located in Begur near Silk Board. Featuring 3 high-rise towers spread across 3.6 acres, it presents thoughtfully crafted 2 & 3 BHK apartments with premium amenities, close to Electronic City and Koramangala.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1n1OBX_bNP-zKZP4BFTv7_YZIEPxBnLoF", "1j8CjCVaiD99uWLOGLe-VwFyclQdVwO_6", "1IQ_iY9EdzclppCpSijk7ajiqAC-qfTnx", "1ptTnNC36E1Kef43XRTFJj8srk5f08VY2", "1aGbjcUJhp_UB63hBAsKCwj-5ncZut7IU", "17gr442j74oIAkc3ZXzGhhKOMZcK-JhSA", "1kgOM3Fnos-Oxej0joRmregIvGawIVEjY", "1Btz4_14yowHYt4FDaJO3nltv-g7cF8yF", "1NjRgQbTGEAS_E_4Nqzet6bepUc4dP10B"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "720 Sq.Ft.",
                "superBuilt": "1,080 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 94,92,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "990 Sq.Ft.",
                "superBuilt": "1,485 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,30,50,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit Hubs",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Silk Board Junction",
                        "dist": "4.0 km",
                        "time": "9 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 1",
                        "dist": "5.5 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Royal Meenakshi Mall",
                        "dist": "4.2 km",
                        "time": "10 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.881200,77.628500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.881200,77.628500",
        "amenities": [
            {
                "name": "Sky Blossom Club",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Center",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Multipurpose Court",
                "icon": "fa-basketball-ball"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 80,
        "title": "DS Max Sky Sanman",
        "subtitle": "Grand 2 & 3 BHK Apartments on Bannerghatta Road",
        "locationKey": "bannerghatta-road-begur-bangalore",
        "locationName": "Bannerghatta Road, South Bangalore",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.8452,
        "lng": 77.6045,
        "reraId": "PRM/KA/RERA/1251/308/PR/160824/006973",
        "priceDisplay": "₹97.30 Lakhs Onwards",
        "basePriceNum": 0.97,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "5.0 Acres",
        "towers": "5 Towers (2B + G + 14 Floors)",
        "totalUnits": "990 Units",
        "possession": "January 2030",
        "heroImage": "https://lh3.googleusercontent.com/d/1Q4CFBOp_HZm311xiuyTUUS-nk08LDLYH",
        "brochureUrl": "https://drive.google.com/file/d/1WBE7U8qwUhLkCstAw-AIhaIrM-FG1L5U/view",
        "brochures": (() => {
            const files = [{"id": "1WBE7U8qwUhLkCstAw-AIhaIrM-FG1L5U", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sky Sanman is a grand residential township spread across 5.0 acres on Bannerghatta Road, South Bangalore. With 5 towers offering 990 spacious 2 & 3 BHK homes, it features an extensive clubhouse, swimming pool, sports courts, and quick access to JP Nagar and NICE Road.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1Q4CFBOp_HZm311xiuyTUUS-nk08LDLYH", "1nLX6Gh_D8ucLPcWrB7Y-pGFQohyisMfb", "1Q40oCHpohjPB9XV7GTt9ZPdomJ5zWMbN", "1B5Prb1MUB_ySoH1Okg5ckNs3LWAn6Gew", "1cnFKAJptK6Ei_nrmJv9qcVGAfeSzHuqJ", "1PylQGzW2G935HaY4_KGNNB6qQ0PCfmCA", "1Qghj3V1JeoxPqBkW3d3pO7CsaGW2errh", "1Y5MjNSVM1feLy4RySdJXJ2ETsoBlX8Iv", "18A2GaD8fOObGlsbzCAsNlbWEADkqQX88", "1plIiMxuwhWOb3xbiLKnK1qTxThdksQBR", "1TqYZBS6kCmYh7wIk5CnhPdPMLg23un_6"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "730 Sq.Ft.",
                "superBuilt": "1,095 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 97,30,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "1,010 Sq.Ft.",
                "superBuilt": "1,515 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,34,50,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Upcoming Pink Line Metro",
                        "dist": "2.5 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Fortis Hospital Bannerghatta",
                        "dist": "4.5 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Expressway & Highways",
                "icon": "fa-road",
                "items": [
                    {
                        "name": "NICE Road Junction",
                        "dist": "2.0 km",
                        "time": "5 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.845200,77.604500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.845200,77.604500",
        "amenities": [
            {
                "name": "Grand Sanman Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Lap Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "State-of-the-Art Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Children's Play Arena",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 81,
        "title": "DS Max Sista Grand",
        "subtitle": "Ultra-Luxury 3 & 4 BHK Apartments in Banashankari 5th Stage",
        "locationKey": "banashankari-5th-stage-bangalore",
        "locationName": "Banashankari 5th Stage, South Bangalore",
        "bangaloreZone": "bangalore-south-west",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9052,
        "lng": 77.5385,
        "reraId": "PRM/KA/RERA/1251/310/PR/121223/006480",
        "priceDisplay": "₹1.47 Cr Onwards",
        "basePriceNum": 1.47,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "2.1 Acres",
        "towers": "2 Towers (2B + G + 14 Floors)",
        "totalUnits": "220 Units",
        "possession": "December 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1EU0YHU_LGwBIISY-HTS_QLobnbLZuxS8",
        "brochureUrl": "https://drive.google.com/file/d/1LIFKYCyf95iCpTNUeM5KfllZmuX2_pLr/view",
        "brochures": (() => {
            const files = [{"id": "1LIFKYCyf95iCpTNUeM5KfllZmuX2_pLr", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sista Grand is an ultra-luxury residential development located in Banashankari 5th Stage, South Bangalore. Across 2.1 acres and 2 towers, it offers 220 exclusive 3 & 4 BHK apartments with opulent amenities, lush green landscapes, and seamless connectivity to Kanakapura Road.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1EU0YHU_LGwBIISY-HTS_QLobnbLZuxS8", "1sGqI4qXK-XPi5bd1-dL64_eRNTL6jy1K", "1a0EW6jzPAN09OE1oosND_msyTvuAp-uM", "1YLf5fcfk6ATRAhgUV6AyREyMsi2qd-_E", "1ivvHCfTJpLMSx6rEj998a4e0qxAmyfDM", "1R0HFgMuhkWBs44eBiAoK9_DfcJSD-2eM", "1yolA4UKUbMg41iRmaJppZlEVOs1aIInQ", "1G1fd0cAPPmUcA2gvk68E-2Vkl07RR0_E", "1v144KXRuxmL0GUc34k4pdVFVKy-_5dpx"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "3 BHK Apartment",
                "carpet": "1,050 Sq.Ft.",
                "superBuilt": "1,575 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,46,00,000"
            },
            {
                "typ": "4 BHK Apartment",
                "carpet": "1,450 Sq.Ft.",
                "superBuilt": "2,175 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 2,02,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Banashankari Metro Station",
                        "dist": "3.5 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Forum South Mall",
                        "dist": "4.0 km",
                        "time": "9 mins"
                    }
                ]
            },
            {
                "category": "Educational Hubs",
                "icon": "fa-graduation-cap",
                "items": [
                    {
                        "name": "PES University",
                        "dist": "5.0 km",
                        "time": "12 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.905200,77.538500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.905200,77.538500",
        "amenities": [
            {
                "name": "Grand Luxury Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Rooftop Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Modern Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Landscaped Gardens",
                "icon": "fa-tree"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 82,
        "title": "DS Max Sahara Grand",
        "subtitle": "Premium 2 BHK Apartments at Hosa Road Junction",
        "locationKey": "hosa-road-junction-bangalore",
        "locationName": "Hosa Road Junction, Electronic City Phase 1, South Bangalore",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.8685,
        "lng": 77.6612,
        "reraId": "PRM/KA/RERA/1251/308/PR/201201/003733",
        "priceDisplay": "₹1.01 Cr Onwards",
        "basePriceNum": 1.01,
        "statusTag": "Ready to Move",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "1.8 Acres",
        "towers": "2 Towers (2B + G + 4 Floors)",
        "totalUnits": "180 Units",
        "possession": "",
        "heroImage": "https://lh3.googleusercontent.com/d/1R4HLHcDKg2O3gDrYzBnD7ctXVnH-x455",
        "brochureUrl": "https://drive.google.com/file/d/1d_IGP7Feq7xB_ZTJSIsGZU6SFUgPNK4-/view",
        "brochures": (() => {
            const files = [{"id": "1d_IGP7Feq7xB_ZTJSIsGZU6SFUgPNK4-", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sahara Grand is a completed premium low-rise residential enclave at Hosa Road Junction near Electronic City Phase 1. Comprising 2 towers across 1.8 acres, it delivers ready-to-move 2 BHK apartments with modern lifestyle amenities and immediate reach to tech parks.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1R4HLHcDKg2O3gDrYzBnD7ctXVnH-x455", "1L7CXWeUGTsehkfjILBEoxYWCfP5SdH-K", "1_1s2vENQ-70JPG68anCc1meRdj5LUlvi", "1BP30AvrFn2_ql0IzAeJL3BrsusCNW8-r", "15E-eB9Zgpy8npQXKBwaCILnC_-EqYi_j", "1Sp3rXll47Kdf2kxTtcs1-LZSyHnIEiEH", "1ujFNbOVtKCCzlE8R-bbYF7xFB3G11JoT", "1nDH1ldKuYLFtheFJ1A882VyEpB3NhzK1", "16Kpod4SJ6iMR9_cFkdAI7fOd_UQZbi_0", "1p3RnlKieAuxHDznEGP5JA0m2lhqkVYaF", "1TuhgQIuzT9xZ-ndg5_LlUfZfZAfODOzF", "16agA0XnO0U5pnMZyWr1Zig8Y459YOmMI", "1XKx9YO0XY7BIte3mOxpcBk__06l0qWxe"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "740 Sq.Ft.",
                "superBuilt": "1,110 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 1,01,00,000"
            },
            {
                "typ": "2 BHK Premium",
                "carpet": "820 Sq.Ft.",
                "superBuilt": "1,230 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,12,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Hosa Road Metro Station",
                        "dist": "1.0 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 1",
                        "dist": "2.5 km",
                        "time": "6 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Central Mall Bellandur",
                        "dist": "6.0 km",
                        "time": "14 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.868500,77.661200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.868500,77.661200",
        "amenities": [
            {
                "name": "Resident Clubhouse",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Children's Play Area",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 83,
        "title": "DS Max Sky Samurai",
        "subtitle": "Premium 2 & 3 BHK Apartments on Soukya Road, Whitefield",
        "locationKey": "soukya-road-whitefield-bangalore",
        "locationName": "Soukya Road, Whitefield, East Bangalore",
        "bangaloreZone": "bangalore-east",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.9812,
        "lng": 77.7885,
        "reraId": "PRM/KA/RERA/1250/304/PR/150224/006622",
        "priceDisplay": "₹78.38 Lakhs Onwards",
        "basePriceNum": 0.78,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "1.3 Acres",
        "towers": "1 Tower (2B + G + 14 Floors)",
        "totalUnits": "280 Units",
        "possession": "December 2028",
        "heroImage": "https://lh3.googleusercontent.com/d/1zGqQZQ-4TaihyZeh2A0qo4lKRWjC4zYL",
        "brochureUrl": "https://drive.google.com/file/d/1HkYZgpTBHzN6BWntuHAxG58nUkPazPwI/view",
        "brochures": (() => {
            const files = [{"id": "1HkYZgpTBHzN6BWntuHAxG58nUkPazPwI", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sky Samurai is a stylish high-rise tower located on Soukya Road, Whitefield. Offering 280 premium 2 & 3 BHK homes across 1.3 acres, it combines smart space planning, premium finishes, and quick connectivity to Whitefield IT hubs and Kadugodi Metro Station.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1zGqQZQ-4TaihyZeh2A0qo4lKRWjC4zYL", "1bBr684FsiUl1l-nbU4cxhQh9N_17ssCJ", "1ClhhH3PWgzMi6rTeVedF5ace-ztwdF4k"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "640 Sq.Ft.",
                "superBuilt": "960 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 78,38,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "910 Sq.Ft.",
                "superBuilt": "1,365 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,11,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Kadugodi Metro Station",
                        "dist": "3.8 km",
                        "time": "8 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "ITPL Tech Park",
                        "dist": "5.8 km",
                        "time": "12 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "Forum Neighbourhood Mall",
                        "dist": "5.0 km",
                        "time": "11 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.981200,77.788500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.981200,77.788500",
        "amenities": [
            {
                "name": "Sky Samurai Club",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Modern Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Indoor Games",
                "icon": "fa-gamepad"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 84,
        "title": "DS Max Sky Sanjeevini",
        "subtitle": "Well-Connected 2 & 3 BHK Apartments on Tumkur Road",
        "locationKey": "tumkur-road-bangalore",
        "locationName": "Tumkur Road, Near Nagasandra Metro, West Bangalore",
        "bangaloreZone": "bangalore-north-west",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 13.0485,
        "lng": 77.4985,
        "reraId": "PRM/KA/RERA/1251/309/PR/180823/006190",
        "priceDisplay": "₹81.43 Lakhs Onwards",
        "basePriceNum": 0.81,
        "statusTag": "Under Construction",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "2.0 Acres",
        "towers": "2 Towers (2B + G + 14 Floors)",
        "totalUnits": "240 Units",
        "possession": "August 2027",
        "heroImage": "https://lh3.googleusercontent.com/d/1mcbpuN5njNXfGjW9I95zLflg7Q-W_jTu",
        "brochureUrl": "https://drive.google.com/file/d/1yxw0t5QP_ndu3X9Bvji1XsQlrLgeNg6X/view",
        "brochures": (() => {
            const files = [{"id": "1yxw0t5QP_ndu3X9Bvji1XsQlrLgeNg6X", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sky Sanjeevini is a well-connected residential development situated on Tumkur Road near Nagasandra Metro Station. Set over 2.0 acres with 2 towers, it features 240 elegant 2 & 3 BHK residences, lifestyle amenities, and effortless transit access to North and West Bangalore.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1mcbpuN5njNXfGjW9I95zLflg7Q-W_jTu", "1PaT884PzAMVDDFphslh4o2Yy3nA8QGnB", "1FcL2YnHoNtf6gd6RXN9GUXuMdvLepLw8", "17XOznqboVa76a0No5ZCmkKmPWeeDlToG", "17yyVPAxi6jpcMFunBj4iC4-aJf7EuxP_"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "670 Sq.Ft.",
                "superBuilt": "1,005 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 81,43,000"
            },
            {
                "typ": "3 BHK Apartment",
                "carpet": "940 Sq.Ft.",
                "superBuilt": "1,410 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 1,14,00,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Nagasandra Metro Station",
                        "dist": "1.2 km",
                        "time": "3 mins"
                    }
                ]
            },
            {
                "category": "Shopping & Leisure",
                "icon": "fa-shopping-bag",
                "items": [
                    {
                        "name": "IKEA Nagasandra",
                        "dist": "1.8 km",
                        "time": "4 mins"
                    }
                ]
            },
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Peenya Industrial Area",
                        "dist": "4.0 km",
                        "time": "9 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=13.048500,77.498500&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=13.048500,77.498500",
        "amenities": [
            {
                "name": "Sanjeevini Club",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Fitness Gym",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Children's Play Zone",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    },
    {
        "id": 85,
        "title": "DS Max Sukruth",
        "subtitle": "Value 2 BHK Apartments in Chandapura",
        "locationKey": "chandapura-hosur-road-bangalore",
        "locationName": "Chandapura, Off Hosur Road, South Bangalore",
        "bangaloreZone": "bangalore-south",
        "typeKey": "apartment",
        "typeLabel": "High-Rise Residential Apartments",
        "lat": 12.7985,
        "lng": 77.7012,
        "reraId": "PRM/KA/RERA/1251/308/PR/100222/004685",
        "priceDisplay": "₹56.40 Lakhs Onwards",
        "basePriceNum": 0.56,
        "statusTag": "Ready to Move",
        "vastuRating": "100% Vastu Compliant Homes",
        "acres": "1.5 Acres",
        "towers": "2 Towers (2B + G + 4 Floors)",
        "totalUnits": "160 Units",
        "possession": "",
        "heroImage": "https://lh3.googleusercontent.com/d/1xmLYMpX0CaSvmHchMld1ak9eeM3DgUHw",
        "brochureUrl": "https://drive.google.com/file/d/1pT7aZGnOXmCtiHR_IxDfG50fudQd7iMq/view",
        "brochures": (() => {
            const files = [{"id": "1pT7aZGnOXmCtiHR_IxDfG50fudQd7iMq", "name": "1.pdf"}];
            return files.map(f => ({
                name: f.name,
                url: `https://drive.google.com/file/d/${f.id}/view`,
                previewUrl: `https://drive.google.com/file/d/${f.id}/preview`
            }));
        })(),
        "videoEmbedUrl": "",
        "description": "DS Max Sukruth is a ready-to-move low-rise residential project located in Chandapura, off Hosur Road. Offering 160 budget-friendly 2 BHK homes across 1.5 acres, it provides comfortable family living with essential modern amenities near Electronic City.",
        "gallery": (() => {
            const baseUrl = "https://lh3.googleusercontent.com/d/";
            const fileIds = ["1xmLYMpX0CaSvmHchMld1ak9eeM3DgUHw", "1m7yfd5YxZBvj0QPAmgG_hKQiPPzU57QZ", "1GpzyC6a8dHsuE5Lj3FNLPECLKZeqh_7V", "1wGb_TWdAPQKbNTeyCxpLmDeJsiQ_T-QE"];
            return fileIds.map(id => ({ url: `${baseUrl}${id}`, title: "", category: "" }));
        })(),
        "floorPlans": [],
        "pricingMatrix": [
            {
                "typ": "2 BHK Apartment",
                "carpet": "580 Sq.Ft.",
                "superBuilt": "870 Sq.Ft.",
                "floorBand": "Typical Floors",
                "allInPrice": "₹ 56,40,000"
            },
            {
                "typ": "2 BHK Regular",
                "carpet": "650 Sq.Ft.",
                "superBuilt": "975 Sq.Ft.",
                "floorBand": "Upper Floors",
                "allInPrice": "₹ 63,20,000"
            }
        ],
        "connectivityCategories": [
            {
                "category": "Workplaces & Tech Hubs",
                "icon": "fa-briefcase",
                "items": [
                    {
                        "name": "Electronic City Phase 2",
                        "dist": "5.0 km",
                        "time": "10 mins"
                    }
                ]
            },
            {
                "category": "Healthcare & Hospitals",
                "icon": "fa-hospital",
                "items": [
                    {
                        "name": "Sparsh Hospital",
                        "dist": "2.0 km",
                        "time": "4 mins"
                    }
                ]
            },
            {
                "category": "Transit & Metro",
                "icon": "fa-subway",
                "items": [
                    {
                        "name": "Bommasandra Metro Station",
                        "dist": "3.5 km",
                        "time": "7 mins"
                    }
                ]
            }
        ],
        "googleMapEmbed": "https://www.google.com/maps?q=12.798500,77.701200&output=embed",
        "googleMapUrl": "https://www.google.com/maps/search/?api=1&query=12.798500,77.701200",
        "amenities": [
            {
                "name": "Sukruth Resident Club",
                "icon": "fa-building"
            },
            {
                "name": "Swimming Pool",
                "icon": "fa-swimming-pool"
            },
            {
                "name": "Gymnasium",
                "icon": "fa-dumbbell"
            },
            {
                "name": "Children's Play Area",
                "icon": "fa-child"
            },
            {
                "name": "24/7 Security",
                "icon": "fa-shield-alt"
            }
        ]
    }
];