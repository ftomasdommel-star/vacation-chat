// Mock Airbnb API data for testing

export const mockListingData = {
  id: "abc123456",
  name: "Sunset Beach Villa",
  host: {
    id: "host789",
    name: "Sarah & Michael",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    superhost: true,
    responseRate: 98,
    responseTime: "within an hour",
    joinedDate: "January 2019",
    totalReviews: 247,
    verified: true,
    languages: ["English", "Spanish", "Hawaiian Pidgin"],
    about: "Aloha! We're Sarah and Michael, a couple who fell in love with Hawaii over 15 years ago. We've been hosting guests at our Waikiki villa since 2019 and absolutely love sharing our little piece of paradise. We're always happy to share our favorite local spots and tips for making the most of your Hawaiian adventure!",
  },
  rating: 4.92,
  totalReviews: 247,
  location: {
    city: "Honolulu",
    state: "Hawaii",
    country: "United States",
  },
  contact: {
    email: "sunsetvillahost@email.com",
    phone: "(808) 555-0123",
    emergencyPhone: "(808) 555-0199",
  },
};

export const mockReviews = [
  {
    id: "rev1",
    author: {
      name: "Jennifer M.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer",
      location: "San Francisco, CA",
    },
    rating: 5,
    date: "December 2024",
    comment: "Absolutely stunning property! The views of Waikiki Beach are breathtaking, especially at sunset. Sarah and Michael were incredibly responsive and provided excellent recommendations for local restaurants. The villa was spotless and had everything we needed. Already planning our return trip!",
    response: {
      from: "Sarah & Michael",
      date: "December 2024",
      text: "Mahalo, Jennifer! We're so happy you enjoyed your stay. It was a pleasure hosting you, and we can't wait to welcome you back to paradise! 🌺",
    },
  },
  {
    id: "rev2",
    author: {
      name: "David K.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      location: "Chicago, IL",
    },
    rating: 5,
    date: "November 2024",
    comment: "Perfect location, just steps from the beach! The AI concierge feature was super helpful - we used it to find the best poke spots and hiking trails. The beds were comfortable, AC worked great, and the kitchen had everything we needed to cook a few meals. Highly recommend!",
  },
  {
    id: "rev3",
    author: {
      name: "Emma S.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
      location: "London, UK",
    },
    rating: 5,
    date: "November 2024",
    comment: "Our family of 5 had the most amazing week here! The kids loved being so close to the beach, and we appreciated all the beach gear provided. The hosts thought of everything - from reef-safe sunscreen to boogie boards. The virtual concierge was brilliant for finding family-friendly activities.",
    response: {
      from: "Sarah & Michael",
      date: "November 2024",
      text: "Thank you so much, Emma! We loved having your family stay with us. So glad the little ones enjoyed the beach! Hope to see you all again soon. Aloha! 🤙",
    },
  },
  {
    id: "rev4",
    author: {
      name: "Carlos R.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
      location: "Miami, FL",
    },
    rating: 4,
    date: "October 2024",
    comment: "Great property in an unbeatable location. The only minor issue was some noise from the street on Friday night, but that's expected in Waikiki. The hosts provided earplugs which was thoughtful. Everything else was perfect - clean, well-equipped, and the check-in process was seamless.",
  },
  {
    id: "rev5",
    author: {
      name: "Lisa T.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
      location: "Seattle, WA",
    },
    rating: 5,
    date: "October 2024",
    comment: "This was our honeymoon destination and it exceeded all expectations! The sunset views from the lanai were magical. Sarah arranged a special welcome basket for us which was such a lovely touch. The property is beautifully decorated with Hawaiian touches throughout. Pure paradise!",
    response: {
      from: "Sarah & Michael",
      date: "October 2024",
      text: "Congratulations on your wedding, Lisa! We were honored to be part of your honeymoon celebration. Wishing you both a lifetime of happiness and many more trips to Hawaii! 💕",
    },
  },
  {
    id: "rev6",
    author: {
      name: "Robert J.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
      location: "Denver, CO",
    },
    rating: 5,
    date: "September 2024",
    comment: "Second time staying here and it's even better than I remembered. The hosts have added some nice upgrades including the new AI chat feature which is incredibly useful. Fast WiFi, great coffee maker, and the beach chairs in the garage are a nice bonus. Will definitely be back!",
  },
];

// Mock current guest booking data
export const mockCurrentBooking = {
  guestName: "Alex Thompson",
  checkIn: (() => {
    const date = new Date();
    date.setDate(date.getDate() - 3); // Started 3 days ago
    return date.toISOString().split('T')[0];
  })(),
  checkOut: (() => {
    const date = new Date();
    date.setDate(date.getDate() + 4); // 4 days remaining
    return date.toISOString().split('T')[0];
  })(),
  guests: 4,
  confirmationCode: "HMWK2024ABC",
};

// Helper function to simulate API call delay
export async function fetchListingData() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockListingData;
}

export async function fetchReviews() {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return mockReviews;
}

export async function fetchCurrentBooking() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockCurrentBooking;
}

export type Review = typeof mockReviews[0];
export type ListingData = typeof mockListingData;
export type BookingData = typeof mockCurrentBooking;
