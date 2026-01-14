// Sample property instruction manual for testing
export const propertyData = {
    property: {
        name: "Sunset Beach Villa",
        address: "2863 Kalakaua Avenue, Honolulu, HI 96815",
        type: "Beach House",
        checkIn: "3:00 PM",
        checkOut: "11:00 AM",
        maxGuests: 6,
        bedrooms: 3,
        bathrooms: 2,
        coordinates: {
            lat: 21.2766,
            lng: -157.8278,
        },
    },

    wifi: {
        networkName: "SunsetVilla_Guest",
        password: "BeachLife2024!",
        tips: "Router is located in the living room behind the TV. If connection is slow, try restarting the router by unplugging it for 30 seconds.",
    },

    parking: {
        type: "Private garage",
        spaces: 2,
        instructions:
            "Use the garage door opener located on the key hook by the front door. Street parking is also available but requires a permit after 6 PM.",
    },

    appliances: {
        kitchen: [
            {
                name: "Coffee Maker",
                location: "Counter by the window",
                instructions:
                    "Nespresso machine - pods are in the drawer below. Press the large cup button for 8oz.",
            },
            {
                name: "Dishwasher",
                location: "Under the counter left of sink",
                instructions:
                    "Use pods from under the sink. Run on 'Normal' cycle. Clean filter monthly.",
            },
            {
                name: "Oven",
                location: "Built-in next to fridge",
                instructions:
                    "Preheat for 10 minutes. Use convection setting for baking.",
            },
            {
                name: "Microwave",
                location: "Above the stove",
                instructions:
                    "Standard operation. Do not use metal containers.",
            },
        ],
        laundry: [
            {
                name: "Washer",
                location: "Laundry room off kitchen",
                instructions:
                    "Use HE detergent only. Pods provided. Normal cycle works for most loads.",
            },
            {
                name: "Dryer",
                location: "Laundry room off kitchen",
                instructions:
                    "Clean lint trap before each use. Medium heat recommended.",
            },
        ],
        entertainment: [
            {
                name: "Smart TV",
                location: "Living room",
                instructions:
                    "Use the black remote. Netflix, Hulu, and Disney+ are logged in. Voice control: say 'Hey Google, turn on TV'",
            },
            {
                name: "Bluetooth Speaker",
                location: "Kitchen counter",
                instructions:
                    "Press the power button, then connect via Bluetooth. Device name: 'SunsetSpeaker'",
            },
            {
                name: "Beach Equipment",
                location: "Garage",
                instructions:
                    "Surfboards, boogie boards, beach chairs, and umbrellas available. Please rinse with hose after use.",
            },
        ],
    },

    houseRules: [
        "No smoking inside the property",
        "No parties or events without prior approval",
        "Quiet hours: 10 PM - 8 AM",
        "No pets unless pre-approved",
        "Please remove shoes when entering",
        "Lock all doors and windows when leaving",
        "Keep garage door closed at night",
    ],

    emergencyContacts: [
        {
            name: "Property Manager - Sarah",
            phone: "(808) 555-0123",
            available: "24/7",
        },
        {
            name: "Maintenance - Kai",
            phone: "(808) 555-0456",
            available: "8 AM - 8 PM",
        },
        {
            name: "Local Police (non-emergency)",
            phone: "(808) 555-0789",
            available: "24/7",
        },
        {
            name: "Nearest Hospital - Straub Medical Center",
            phone: "(808) 522-4000",
            address: "888 South King Street, Honolulu",
        },
    ],

    localRecommendations: {
        restaurants: [
            {
                name: "Duke's Waikiki",
                cuisine: "Hawaiian/Seafood",
                price: "$$",
                distance: "5 min walk",
                description:
                    "Iconic beachfront restaurant with live Hawaiian music. Named after Duke Kahanamoku.",
                mustTry: "Hula Pie",
            },
            {
                name: "Marukame Udon",
                cuisine: "Japanese",
                price: "$",
                distance: "10 min walk",
                description:
                    "Fresh handmade udon noodles. Expect a line but it moves fast!",
                mustTry: "Nikutama Udon",
            },
            {
                name: "Helena's Hawaiian Food",
                cuisine: "Hawaiian",
                price: "$",
                distance: "15 min drive",
                description:
                    "James Beard Award winner. Authentic Hawaiian food since 1946.",
                mustTry: "Pipikaula Short Ribs",
            },
            {
                name: "Hy's Steakhouse",
                cuisine: "Steakhouse",
                price: "$$$",
                distance: "8 min walk",
                description:
                    "Upscale steakhouse with tableside Caesar salad. Reservations required.",
                mustTry: "Bone-in Ribeye",
            },
            {
                name: "Giovanni's Shrimp Truck",
                cuisine: "Seafood",
                price: "$",
                distance: "45 min drive (North Shore)",
                description:
                    "Famous shrimp truck on the North Shore. Worth the drive!",
                mustTry: "Garlic Shrimp",
            },
        ],
        cafes: [
            {
                name: "Island Vintage Coffee",
                type: "Coffee Shop",
                distance: "5 min walk",
                description: "100% Kona coffee and amazing açaí bowls.",
            },
            {
                name: "Honolulu Coffee Co",
                type: "Cafe",
                distance: "3 min walk",
                description: "Local roaster with great espresso drinks.",
            },
        ],
        groceries: [
            {
                name: "Foodland Farms",
                distance: "10 min walk",
                description: "Full grocery store with local Hawaiian products.",
            },
            {
                name: "ABC Store",
                distance: "2 min walk",
                description:
                    "Convenience store chain - great for snacks, drinks, and souvenirs.",
            },
        ],
        activities: [
            {
                name: "Waikiki Beach",
                type: "Beach",
                distance: "3 min walk",
                description:
                    "World-famous beach perfect for swimming, surfing lessons, and people watching.",
            },
            {
                name: "Diamond Head",
                type: "Hiking",
                distance: "10 min drive",
                description:
                    "Iconic volcanic crater hike with panoramic views. Go early to avoid crowds and heat.",
            },
            {
                name: "Pearl Harbor",
                type: "Historical",
                distance: "30 min drive",
                description:
                    "USS Arizona Memorial and WWII museums. Book tickets in advance online.",
            },
            {
                name: "Hanauma Bay",
                type: "Snorkeling",
                distance: "20 min drive",
                description:
                    "Best snorkeling on Oahu. Reservations required. Closed Mondays and Tuesdays.",
            },
            {
                name: "North Shore",
                type: "Beach/Surfing",
                distance: "45 min drive",
                description:
                    "Famous surf beaches like Pipeline and Sunset Beach. Great food trucks too!",
            },
        ],
        wellness: [
            {
                name: "Yoga by the Sea",
                type: "Yoga",
                distance: "5 min walk",
                description:
                    "Sunrise yoga on Waikiki Beach. Free classes on weekends.",
            },
            {
                name: "Na Ho'ola Spa at Hyatt",
                type: "Spa",
                distance: "10 min walk",
                description: "Luxury spa with traditional Hawaiian treatments.",
            },
        ],
    },

    weatherTips: {
        sunny: {
            activities: [
                "Beach day at Waikiki",
                "Snorkeling at Hanauma Bay",
                "Hike Diamond Head (go early!)",
                "Surfing lessons",
                "Catamaran sunset cruise",
            ],
            tips: [
                "Apply reef-safe sunscreen frequently (required by law in Hawaii)",
                "Stay hydrated - tropical sun is intense",
                "Beach umbrellas are in the garage",
                "Best beach time: before 10 AM or after 3 PM",
            ],
        },
        cloudy: {
            activities: [
                "Visit Pearl Harbor memorials",
                "Explore Iolani Palace",
                "Shopping at Ala Moana Center",
                "Drive to North Shore for food trucks",
            ],
            tips: [
                "Still wear sunscreen - UV rays penetrate clouds",
                "Great day for hiking without intense heat",
                "Perfect weather for exploring Honolulu",
            ],
        },
        rainy: {
            activities: [
                "Movie day with Netflix",
                "Visit Bishop Museum",
                "Shopping at Royal Hawaiian Center",
                "Spa day at a resort",
            ],
            tips: [
                "Rain in Hawaii is usually brief - wait it out!",
                "Bring a light rain jacket when going out",
                "Board games in the living room cabinet",
                "Great time to plan tomorrow's adventures",
            ],
        },
        windy: {
            activities: [
                "Watch surfers at Pipeline (North Shore)",
                "Kite surfing at Kailua Beach",
                "Visit indoor attractions like aquarium",
                "Explore Chinatown for food and culture",
            ],
            tips: [
                "Trade winds keep the island cool",
                "Not ideal for beach umbrellas",
                "Great waves for experienced surfers",
                "Windward side may be rainier",
            ],
        },
    },

    gettingAround: {
        car: "Recommended for exploring beyond Waikiki. Traffic can be heavy during rush hours. Parking in Waikiki is expensive ($30-50/day).",
        uber: "Readily available in Waikiki and Honolulu. Good option for nights out.",
        biking: "Beach cruiser bikes available in garage. Great for short trips along Kalakaua Avenue.",
        walking:
            "Waikiki is very walkable. Beach, restaurants, and shops all within walking distance.",
        bus: "TheBus system covers the whole island. $2.75 per ride. Great for budget travelers.",
    },

    checkout: {
        instructions: [
            "Strip beds and leave linens in the laundry room",
            "Run dishwasher if there are dirty dishes",
            "Take out trash to bins on the side of house",
            "Turn off all lights and AC",
            "Lock all doors and windows",
            "Leave keys on the kitchen counter",
            "Close garage door",
        ],
        lateCheckout:
            "Available upon request for an additional $50. Contact Sarah to arrange.",
    },

    faqs: [
        {
            question: "Is the beach private?",
            answer: "The beach is public, but you have direct access via the stairs at the back of the property.",
        },
        {
            question: "Are towels provided?",
            answer: "Yes! Bath towels are in the bathrooms. Beach towels are in the hall closet.",
        },
        {
            question: "Can we have a bonfire?",
            answer: "Beach bonfires are allowed in designated fire pits only. Check local regulations as they change seasonally.",
        },
        {
            question: "Is there air conditioning?",
            answer: "Yes, the central AC thermostat is in the hallway. Please keep it at 72°F or higher to conserve energy.",
        },
        {
            question: "What's the garbage schedule?",
            answer: "Trash pickup is Tuesday morning. Recycling is Thursday. Bins are on the side of the house.",
        },
    ],

    // Extended property policies for handling various guest questions
    detailedPolicies: {
        outdoorFurniture: {
            chairs: "Yes, you can put chairs outside on the lanai/patio. We have 4 folding beach chairs in the garage you can use. Please bring them back inside or fold them down if there's strong wind forecast.",
            tables: "The outdoor dining table and chairs can stay outside. Please use the umbrella during sunny days to protect the table surface.",
            cushions:
                "Please bring outdoor cushions inside at night or if rain is expected. Store them in the bench by the back door.",
        },
        lighting: {
            exteriorLights:
                "You don't need to leave outside lights on all night. The motion-sensor lights at the entrance and back door will activate automatically. The pathway lights are solar-powered and turn on/off automatically.",
            interiorLights:
                "Please turn off all interior lights when leaving or going to bed to conserve energy.",
            porchLight:
                "The front porch light can be left on if you're expecting a late arrival, but it's not required for security.",
        },
        security: {
            locks: "Please lock all doors and windows when leaving the property, even for short trips.",
            alarm: "There is no alarm system, but the property has motion-sensor lights and a Ring doorbell camera at the front entrance.",
            safe: "A small safe is available in the master bedroom closet for valuables. The code is the last 4 digits of the property address (2863).",
            keys: "Please don't make copies of the keys. If you lose a key, contact Sarah immediately.",
        },
        pool: {
            hours: "The pool can be used from 8 AM to 10 PM. Please be mindful of noise during evening hours.",
            heating:
                "The pool is heated to 82°F. If you'd like it warmer, contact Sarah (additional charges may apply).",
            rules: "No glass near the pool. Shower before entering. Children must be supervised at all times.",
            towels: "Pool towels are in the cabinet by the back door. Please hang them to dry after use.",
        },
        bbq: {
            usage: "The BBQ grill is available for guest use. Propane tank is connected and ready.",
            cleaning:
                "Please clean the grill grates after use. Brush and cleaning supplies are in the outdoor storage box.",
            location:
                "The BBQ is on the back patio. Please don't move it closer to the house.",
        },
        noise: {
            quietHours:
                "Quiet hours are from 10 PM to 8 AM. Please keep music and conversations at reasonable levels during these times.",
            music: "Outdoor speakers can be used until 9 PM. Please be considerate of neighbors.",
            parties:
                "Gatherings of more than 8 people require prior approval. No large parties or events without written permission.",
        },
        pets: {
            policy: "Pets are not allowed unless pre-approved. If approved, a pet fee of $100 applies.",
            restrictions:
                "Pets must not be left unattended. Please clean up after your pet immediately.",
        },
        smoking: {
            policy: "Smoking is strictly prohibited inside the property. You may smoke outside on the patio, but please dispose of cigarette butts properly in the designated container.",
            violations:
                "A $250 cleaning fee will be charged if evidence of indoor smoking is found.",
        },
        garbage: {
            schedule:
                "Trash pickup is Tuesday, recycling is Thursday. Bins are on the side of the house.",
            sorting:
                "Please separate recyclables (blue bin) from regular trash (black bin). Compost (green bin) is optional.",
            instructions:
                "Take bins to the curb the night before pickup. Return them to the side of the house after pickup.",
        },
        water: {
            drinking:
                "Tap water is safe to drink. Filtered water pitcher is in the fridge.",
            conservation:
                "Hawaii has limited freshwater. Please be mindful of water usage - take shorter showers and report any leaks.",
        },
        electricity: {
            conservation:
                "Electricity is expensive in Hawaii. Please turn off AC when leaving and use fans when possible.",
            outages:
                "Flashlights are in the kitchen drawer by the fridge. Candles are in the living room cabinet.",
        },
    },
};

export type PropertyData = typeof propertyData;
