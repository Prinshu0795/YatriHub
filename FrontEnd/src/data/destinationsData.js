export const destinations = [
  {
    id: "mathura",
    name: "Mathura",
    title: "Birthplace of Lord Krishna",
    state: "Uttar Pradesh",
    rating: 4.8,
    reviewsCount: 1420,
    weather: "26°C Sunny",
    crowdLevel: "Moderate",
    crowdBadgeColor: "bg-amber-500",
    bestTime: "Oct to Mar",
    category: "Spiritual",
    bannerImage: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80"
    ],
    coords: [27.4924, 77.6737],
    budgetRange: "₹800 - ₹2,500 / day",
    description: "Mathura is the revered birthplace of Lord Krishna, dotted with ancient ghats along the sacred Yamuna River, grand temples, and vibrant markets selling famous Mathura Peda.",
    attractions: [
      { name: "Shri Krishna Janmabhoomi", type: "Temple Complex", rating: 4.9, timeNeeded: "2 Hours" },
      { name: "Vishram Ghat", type: "Sacred River Bank", rating: 4.7, timeNeeded: "1.5 Hours" },
      { name: "Dwarkadhish Temple", type: "Historic Temple", rating: 4.8, timeNeeded: "1 Hour" },
      { name: "Gita Mandir", type: "Architecture & Culture", rating: 4.6, timeNeeded: "1 Hour" }
    ],
    suggestedItinerary: [
      { day: 1, title: "Sacred Beginnings", plan: "Morning visit to Krishna Janmabhoomi -> Afternoon lunch at Shankar Mithai -> Evening Yamuna Aarti at Vishram Ghat." },
      { day: 2, title: "Heritage & Temples", plan: "Early morning at Dwarkadhish Temple -> Exploration of Potara Kund & Govt Museum -> Peda tasting tour in Chhatta Bazaar." }
    ],
    travelTips: [
      "Beware of mischievous monkeys; keep eyeglasses and phones inside your bag.",
      "Attend the 6:30 PM evening Aarti at Vishram Ghat by taking a wooden rowboat.",
      "Fixed E-Rickshaw fare from station to Janmabhoomi is ₹20-₹30 per seat."
    ]
  },
  {
    id: "vrindavan",
    name: "Vrindavan",
    title: "City of 5,000 Temples",
    state: "Uttar Pradesh",
    rating: 4.9,
    reviewsCount: 2310,
    weather: "25°C Pleasant",
    crowdLevel: "High",
    crowdBadgeColor: "bg-rose-500",
    bestTime: "Oct to Mar",
    category: "Spiritual",
    bannerImage: "https://images.unsplash.com/photo-1627894069584-c8c3683f2a87?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1627894069584-c8c3683f2a87?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=600&q=80"
    ],
    coords: [27.5804, 77.7006],
    budgetRange: "₹700 - ₹3,000 / day",
    description: "Vrindavan is where Lord Krishna spent his childhood. Famous for Bankey Bihari Darshan, ISKCON temple, Prem Mandir lighting show, and sacred Parikrama paths.",
    attractions: [
      { name: "Bankey Bihari Temple", type: "Sacred Shrine", rating: 4.9, timeNeeded: "2 Hours" },
      { name: "Prem Mandir", type: "Marble Marvel", rating: 4.9, timeNeeded: "2.5 Hours" },
      { name: "ISKCON Krishna Balaram Mandir", type: "Global Spiritual Hub", rating: 4.8, timeNeeded: "1.5 Hours" },
      { name: "Nidhivan", type: "Mystical Garden", rating: 4.7, timeNeeded: "1 Hour" }
    ],
    suggestedItinerary: [
      { day: 1, title: "Bihari Ji & Prem Mandir", plan: "Morning Darshan at Banke Bihari -> ISKCON Prasadam Lunch -> Evening Prem Mandir Light & Musical Fountain show." },
      { day: 2, title: "Parikrama & Nidhivan", plan: "Early morning Vrindavan Parikrama -> Nidhivan walkthrough -> Evening Yamuna Boat ride at Keshi Ghat." }
    ],
    travelTips: [
      "Banke Bihari temple closes during afternoon hours (12 PM - 4:30 PM). Plan accordingly.",
      "Prem Mandir light show starts at 7:00 PM every evening."
    ]
  },
  {
    id: "varanasi",
    name: "Varanasi",
    title: "The Spiritual Capital of India",
    state: "Uttar Pradesh",
    rating: 4.9,
    reviewsCount: 3890,
    weather: "27°C Sunny",
    crowdLevel: "Very High",
    crowdBadgeColor: "bg-red-600",
    bestTime: "Nov to Feb",
    category: "Heritage",
    bannerImage: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80"
    ],
    coords: [25.3176, 82.9739],
    budgetRange: "₹1,000 - ₹4,500 / day",
    description: "One of the world's oldest continually inhabited cities. Renowned for Kashi Vishwanath Dham, grand Ganga Aarti at Dashashwamedh Ghat, Banarasi silk, and street food.",
    attractions: [
      { name: "Kashi Vishwanath Temple", type: "Jyotirlinga", rating: 4.9, timeNeeded: "3 Hours" },
      { name: "Dashashwamedh Ghat", type: "Ganga Aarti Site", rating: 4.9, timeNeeded: "2 Hours" },
      { name: "Manikarnika Ghat", type: "Historic Ghat", rating: 4.7, timeNeeded: "1 Hour" },
      { name: "Sarnath", type: "Buddhist Heritage", rating: 4.8, timeNeeded: "3 Hours" }
    ],
    suggestedItinerary: [
      { day: 1, title: "Kashi Darshan & Ganga Aarti", plan: "5 AM Sunrise Boat Tour -> Kashi Vishwanath Corridor -> Evening Dashashwamedh Ganga Aarti." },
      { day: 2, title: "Sarnath & Heritage Lanes", plan: "Excursion to Sarnath stupa & museum -> Banarasi Silk Saree shopping -> Blue Lassi tasting." }
    ],
    travelTips: [
      "Book Kashi Vishwanath Sugam Darshan tickets online to skip long queues.",
      "Ganga Aarti starts around 6:45 PM; grab a boat or ghat seat by 5:30 PM."
    ]
  },
  {
    id: "ayodhya",
    name: "Ayodhya",
    title: "The Land of Shri Ram",
    state: "Uttar Pradesh",
    rating: 4.9,
    reviewsCount: 4120,
    weather: "26°C Clear",
    crowdLevel: "High",
    crowdBadgeColor: "bg-rose-500",
    bestTime: "Oct to Mar",
    category: "Spiritual",
    bannerImage: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=600&q=80"
    ],
    coords: [26.7922, 82.1998],
    budgetRange: "₹900 - ₹3,500 / day",
    description: "Ayodhya is the revered birthplace of Lord Ram. Experience the architectural grandeur of Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Saryu Ghat Aarti, and Ram Ki Paidi.",
    attractions: [
      { name: "Shri Ram Janmabhoomi Mandir", type: "Grand Temple", rating: 5.0, timeNeeded: "3 Hours" },
      { name: "Hanuman Garhi", type: "Hilltop Temple", rating: 4.8, timeNeeded: "1.5 Hours" },
      { name: "Ram Ki Paidi", type: "Riverfront Ghats", rating: 4.7, timeNeeded: "2 Hours" },
      { name: "Kanak Bhawan", type: "Royal Palace Temple", rating: 4.8, timeNeeded: "1 Hour" }
    ],
    suggestedItinerary: [
      { day: 1, title: "Ram Lalla Darshan", plan: "Morning Hanuman Garhi darshan -> Ram Janmabhoomi Mandir -> Evening Laser Light Show at Ram Ki Paidi." },
      { day: 2, title: "Saryu Aarti & Palaces", plan: "Morning Saryu Dip & Aarti -> Kanak Bhawan walkthrough -> Nageshwarnath Temple visit." }
    ],
    travelTips: [
      "Electronics and leather items are strictly prohibited inside Ram Mandir premises. Free lockers available.",
      "Visit Hanuman Garhi before Ram Mandir as per traditional custom."
    ]
  },
  {
    id: "jaipur",
    name: "Jaipur",
    title: "The Pink City of Royalty",
    state: "Rajasthan",
    rating: 4.8,
    reviewsCount: 2980,
    weather: "28°C Sunny",
    crowdLevel: "Moderate",
    crowdBadgeColor: "bg-amber-500",
    bestTime: "Oct to Mar",
    category: "Culture",
    bannerImage: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80"
    ],
    coords: [26.9124, 75.7873],
    budgetRange: "₹1,200 - ₹5,000 / day",
    description: "Capital of Rajasthan famous for Hawa Mahal, Amber Fort, City Palace, traditional handicraft bazaars, Pyaz Kachori, and royal Rajput heritage.",
    attractions: [
      { name: "Amber Fort", type: "Royal Hill Fort", rating: 4.9, timeNeeded: "3 Hours" },
      { name: "Hawa Mahal", type: "Palace of Winds", rating: 4.7, timeNeeded: "1 Hour" },
      { name: "City Palace", type: "Museum & Residence", rating: 4.8, timeNeeded: "2 Hours" },
      { name: "Nahargarh Fort", type: "Sunset Point", rating: 4.8, timeNeeded: "2 Hours" }
    ],
    suggestedItinerary: [
      { day: 1, title: "Forts & Sunsets", plan: "Morning Amber Fort guided tour -> Jal Mahal photostop -> Sunset view from Nahargarh Fort." },
      { day: 2, title: "Royal City Heritage", plan: "Hawa Mahal photo op -> City Palace & Jantar Mantar -> Shopping at Johari & Bapu Bazaar." }
    ],
    travelTips: [
      "Buy the composite ticket to save money across Amber Fort, Jantar Mantar, Hawa Mahal, and Albert Hall."
    ]
  },
  {
    id: "goa",
    name: "Goa",
    title: "Sun, Sand & Coastal Vibes",
    state: "Goa",
    rating: 4.7,
    reviewsCount: 5120,
    weather: "30°C Tropical",
    crowdLevel: "Moderate",
    crowdBadgeColor: "bg-emerald-500",
    bestTime: "Nov to Feb",
    category: "Beach",
    bannerImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80"
    ],
    coords: [15.2993, 74.124],
    budgetRange: "₹1,500 - ₹7,000 / day",
    description: "Tropical paradise famous for golden sand beaches, Portuguese heritage churches, water sports, vibrant shacks, and Mandovi river cruises.",
    attractions: [
      { name: "Calangute & Baga Beach", type: "Water Sports & Shacks", rating: 4.7, timeNeeded: "4 Hours" },
      { name: "Basilica of Bom Jesus", type: "UNESCO Heritage", rating: 4.8, timeNeeded: "1.5 Hours" },
      { name: "Fort Aguada", type: "17th Century Lighthouse", rating: 4.6, timeNeeded: "2 Hours" },
      { name: "Dudhsagar Waterfalls", type: "Nature Trek", rating: 4.8, timeNeeded: "5 Hours" }
    ],
    suggestedItinerary: [
      { day: 1, title: "North Goa Beaches", plan: "Fort Aguada morning -> Calangute water sports -> Sunset at Anjuna / Baga beach shack." },
      { day: 2, title: "South Goa Heritage", plan: "Old Goa Basilica -> Mangueshi Temple -> Mandovi River Sunset Cruise." }
    ],
    travelTips: [
      "Rent a scooter (₹300-₹500/day) for convenient coastal exploring."
    ]
  },
  {
    id: "agra",
    name: "Agra",
    title: "Home of the Taj Mahal",
    state: "Uttar Pradesh",
    rating: 4.8,
    reviewsCount: 3450,
    weather: "27°C Sunny",
    crowdLevel: "High",
    crowdBadgeColor: "bg-rose-500",
    bestTime: "Oct to Mar",
    category: "Heritage",
    bannerImage: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
    ],
    coords: [27.1767, 78.0081],
    budgetRange: "₹1,000 - ₹4,000 / day",
    description: "The city of eternal love housing the iconic Taj Mahal, grand Agra Fort, Mehtab Bagh sunset views, and delicious Agra Petha.",
    attractions: [
      { name: "Taj Mahal", type: "Wonder of the World", rating: 5.0, timeNeeded: "3 Hours" },
      { name: "Agra Fort", type: "Mughal Stronghold", rating: 4.8, timeNeeded: "2 Hours" },
      { name: "Mehtab Bagh", type: "Riverside Garden View", rating: 4.6, timeNeeded: "1.5 Hours" },
      { name: "Fatehpur Sikri", type: "Ghost City", rating: 4.7, timeNeeded: "3 Hours" }
    ],
    suggestedItinerary: [
      { day: 1, title: "Taj Sunrise & Fort", plan: "5:30 AM Taj Mahal sunrise entry -> Agra Fort -> Sunset from Mehtab Bagh across Yamuna." },
      { day: 2, title: "Fatehpur Sikri Excursion", plan: "Drive to Buland Darwaza & Fatehpur Sikri -> Sadar Bazaar Petha tasting." }
    ],
    travelTips: [
      "Taj Mahal remains CLOSED on Fridays. Plan accordingly."
    ]
  },
  {
    id: "haridwar",
    name: "Haridwar",
    title: "Gateway to the Gods",
    state: "Uttarakhand",
    rating: 4.8,
    reviewsCount: 1840,
    weather: "22°C Cool",
    crowdLevel: "Moderate",
    crowdBadgeColor: "bg-amber-500",
    bestTime: "Sep to Apr",
    category: "Spiritual",
    bannerImage: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=600&q=80"
    ],
    coords: [29.9457, 78.1642],
    budgetRange: "₹800 - ₹3,000 / day",
    description: "Where Holy River Ganga enters the Indo-Gangetic plains. Renowned for Har Ki Pauri Ganga Aarti, Mansa Devi ropeway, and gateway to Char Dham.",
    attractions: [
      { name: "Har Ki Pauri", type: "Sacred Ghat", rating: 4.9, timeNeeded: "2 Hours" },
      { name: "Mansa Devi Temple", type: "Hilltop Shrine", rating: 4.7, timeNeeded: "2 Hours" },
      { name: "Chandi Devi Temple", type: "Ropeway Temple", rating: 4.6, timeNeeded: "2 Hours" },
      { name: "Bharat Mata Mandir", type: "8-Story Temple", rating: 4.5, timeNeeded: "1 Hour" }
    ],
    suggestedItinerary: [
      { day: 1, title: "Ganga Dip & Evening Aarti", plan: "Holy dip at Brahmakund -> Mansa Devi cable car -> 6:00 PM Har Ki Pauri Maha Aarti." },
      { day: 2, title: "Rishikesh Day Excursion", plan: "Drive to Lakshman Jhula & Triveni Ghat -> Evening Ganga Aarti in Rishikesh." }
    ],
    travelTips: [
      "Take the combined Udankhatola ropeway ticket for Mansa Devi and Chandi Devi."
    ]
  }
];
