export const faresMatrix = [
  {
    from: "Mathura Junction Railway Station",
    to: "Shri Krishna Janmabhoomi",
    distanceKm: 4.2,
    estimatedMinutes: 15,
    modes: [
      { mode: "E-Rickshaw (Shared)", minPrice: 20, avgPrice: 25, maxPrice: 30, advice: "Pay per seat. Standard rate is ₹20." },
      { mode: "Auto (Full Auto)", minPrice: 80, avgPrice: 100, maxPrice: 120, advice: "Negotiate before getting in." },
      { mode: "App Cab (Uber/Ola)", minPrice: 120, avgPrice: 150, maxPrice: 180, advice: "Best for AC comfort & luggage." }
    ]
  },
  {
    from: "Mathura Station",
    to: "Vrindavan Banke Bihari",
    distanceKm: 12.5,
    estimatedMinutes: 30,
    modes: [
      { mode: "E-Rickshaw / Tempo", minPrice: 40, avgPrice: 50, maxPrice: 60, advice: "Board shared tempo near station exit." },
      { mode: "Auto (Private)", minPrice: 250, avgPrice: 300, maxPrice: 350, advice: "Direct drop to Chhatikara / Attalla." },
      { mode: "App Cab", minPrice: 350, avgPrice: 420, maxPrice: 500, advice: "Includes toll tax." }
    ]
  },
  {
    from: "Varanasi Cantt Railway Station",
    to: "Kashi Vishwanath Corridor (Godowlia)",
    distanceKm: 4.8,
    estimatedMinutes: 20,
    modes: [
      { mode: "Auto (Shared)", minPrice: 30, avgPrice: 35, maxPrice: 40, advice: "Get off at Godowlia Chowk." },
      { mode: "Auto (Reserved)", minPrice: 120, avgPrice: 150, maxPrice: 200, advice: "Vehicles restricted near ghats after 4 PM." },
      { mode: "Cycle Rickshaw", minPrice: 50, avgPrice: 70, maxPrice: 100, advice: "Best for narrow lanes." }
    ]
  },
  {
    from: "Ayodhya Dham Railway Station",
    to: "Shri Ram Janmabhoomi Mandir",
    distanceKm: 2.1,
    estimatedMinutes: 8,
    modes: [
      { mode: "Electric Bus", minPrice: 10, avgPrice: 15, maxPrice: 20, advice: "Government green eco buses." },
      { mode: "E-Rickshaw", minPrice: 20, avgPrice: 30, maxPrice: 40, advice: "Plenty of e-rickshaws available." }
    ]
  },
  {
    from: "Agra Cantt Railway Station",
    to: "Taj Mahal East Gate",
    distanceKm: 6.5,
    estimatedMinutes: 22,
    modes: [
      { mode: "Prepaid Auto", minPrice: 150, avgPrice: 180, maxPrice: 220, advice: "Use official UP Police prepaid counter inside station." },
      { mode: "App Cab", minPrice: 200, avgPrice: 250, maxPrice: 300, advice: "AC comfort." }
    ]
  }
];

export const guidesData = [
  {
    id: "g1",
    name: "Pandit Rajesh Shastri",
    city: "Mathura & Vrindavan",
    rating: 4.9,
    reviewsCount: 140,
    languages: ["Hindi", "English", "Sanskrit"],
    experience: "12 Years",
    pricePerHour: 400,
    verifiedBadge: true,
    specialization: "Vedic History, Temple Secrets & VIP Queue Navigation",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    phone: "+91 98765 43210"
  },
  {
    id: "g2",
    name: "Acharya Anand Pandey",
    city: "Varanasi",
    rating: 4.95,
    reviewsCount: 280,
    languages: ["Hindi", "English", "French"],
    experience: "15 Years",
    pricePerHour: 500,
    verifiedBadge: true,
    specialization: "Ghat Heritage Boat Tours & Kashi Vishwanath History",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    phone: "+91 98123 45678"
  },
  {
    id: "g3",
    name: "Sunita Verma",
    city: "Ayodhya",
    rating: 4.85,
    reviewsCount: 95,
    languages: ["Hindi", "English"],
    experience: "7 Years",
    pricePerHour: 350,
    verifiedBadge: true,
    specialization: "Ramayana History, Saryu Heritage & Women Tour Comfort",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    phone: "+91 97654 32109"
  }
];

export const scamsData = [
  {
    id: "s1",
    city: "Mathura / Vrindavan",
    title: "Fake VIP Darshan Pass Sellers",
    category: "Overcharging / Fake Ticket",
    severity: "High",
    description: "Touters outside Banke Bihari temple offering instant front-row VIP entry for ₹500-₹1000 per person.",
    prevention: "Banke Bihari temple does NOT sell official VIP passes. Entry is completely free for all devotees. Beware of scammers outside.",
    icon: "warning"
  },
  {
    id: "s2",
    city: "Varanasi",
    title: "Manikarnika Wood Donation Scam",
    category: "Emotional Extortion",
    severity: "High",
    description: "Falsely asking tourists for money claiming it funds firewood for poor families cremated at Manikarnika Ghat.",
    prevention: "Kindly decline. Charitable wood funds have official trusts with printed receipts inside the main office.",
    icon: "alert"
  },
  {
    id: "s3",
    city: "Agra",
    title: "Auto Driver Gem & Handicraft Store Detour",
    category: "Commission Trap",
    severity: "Medium",
    description: "Auto drivers promising ₹50 rides to Taj Mahal if you stop at marble handicraft shops 'just to look'.",
    prevention: "Insist on going directly to Taj Mahal East/West Gate without making retail stops.",
    icon: "info"
  }
];

export const amenitiesData = {
  parkings: [
    {
      id: "p1",
      name: "Chhatikara Multi-level Parking",
      city: "Vrindavan",
      availableSlots: 142,
      totalSlots: 300,
      pricePerHour: 30,
      distance: "800m from Prem Mandir",
      coords: [27.575, 77.69],
      facilities: ["CCTV", "EV Charging", "Covered Shade"]
    },
    {
      id: "p2",
      name: "Godowlia Multi-level Parking",
      city: "Varanasi",
      availableSlots: 48,
      totalSlots: 250,
      pricePerHour: 40,
      distance: "400m from Kashi Vishwanath Gate",
      coords: [25.31, 83.008],
      facilities: ["Elevator", "Security Guard", "24/7 Access"]
    },
    {
      id: "p3",
      name: "Ram Ki Paidi Parking Hub",
      city: "Ayodhya",
      availableSlots: 210,
      totalSlots: 500,
      pricePerHour: 20,
      distance: "200m from Saryu Ghat",
      coords: [26.795, 82.202],
      facilities: ["Golf Cart Transfer", "Clean Toilets", "Water Station"]
    }
  ],
  washrooms: [
    {
      id: "w1",
      name: "Swachh Bharat Deluxe Pink Toilet",
      city: "Mathura",
      hygieneScore: 4.8,
      isFree: true,
      price: "Free",
      isAccessible: true,
      babyCare: true,
      distance: "150m from Janmabhoomi Gate",
      coords: [27.493, 77.674]
    },
    {
      id: "w2",
      name: "Ganga Corridor Public Comfort Hub",
      city: "Varanasi",
      hygieneScore: 4.9,
      isFree: false,
      price: "₹5",
      isAccessible: true,
      babyCare: true,
      distance: "Inside Corridor Gate 3",
      coords: [25.311, 83.011]
    },
    {
      id: "w3",
      name: "Smart City Modular Restroom",
      city: "Ayodhya",
      hygieneScore: 4.7,
      isFree: false,
      price: "₹5",
      isAccessible: true,
      babyCare: false,
      distance: "Near Hanuman Garhi steps",
      coords: [26.792, 82.198]
    }
  ]
};
