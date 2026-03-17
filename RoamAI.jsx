
import { useState, useEffect, useRef, useCallback } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const GUIDES = [
  { id: 1, name: "Ayaan Khan", specialty: "Old City & History", areas: "Charminar, Mecca Masjid, Laad Bazaar", languages: ["English", "Hindi", "Urdu"], style: "Storytelling", price: 499, rating: 4.8, reviews: 142, avatar: "AK", category: "culture", badge: "Top Rated", color: "#6C63FF" },
  { id: 2, name: "Sneha Reddy", specialty: "Cafes & Chill", areas: "Jubilee Hills, Banjara Hills, Film Nagar", languages: ["English", "Telugu"], style: "Friendly", price: 399, rating: 4.7, reviews: 98, avatar: "SR", category: "chill", badge: "Trending", color: "#FF7A18" },
  { id: 3, name: "Rahul Verma", specialty: "Food Tours & Biryani Trail", areas: "Charminar, Nampally, Abids", languages: ["English", "Hindi"], style: "Energetic", price: 599, rating: 4.9, reviews: 201, avatar: "RV", category: "food", badge: "⭐ Best", color: "#00C9A7" },
  { id: 4, name: "Fatima Begum", specialty: "Cultural & Spiritual", areas: "Old City, Hussain Sagar, Birla Mandir", languages: ["English", "Urdu"], style: "Calm & Insightful", price: 449, rating: 4.8, reviews: 117, avatar: "FB", category: "spiritual", badge: "Verified", color: "#FF6B9D" },
  { id: 5, name: "Arjun Patel", specialty: "Budget Explorer", areas: "Secunderabad, Tank Bund, Necklace Road", languages: ["English", "Hindi", "Telugu"], style: "Casual & Fun", price: 199, rating: 4.5, reviews: 63, avatar: "AP", category: "adventure", badge: "Budget Pick", color: "#FFD93D" },
];

const STAYS = {
  cultural: [
    { id: 1, name: "Royal Heritage Stay", location: "Old City", price: 1800, vibe: "Regal & Historic", rating: 4.7 },
    { id: 2, name: "Old City Haveli", location: "Charminar Area", price: 2200, vibe: "Traditional Charm", rating: 4.8 },
    { id: 3, name: "Pearl Residency", location: "Laad Bazaar", price: 1500, vibe: "Elegant Heritage", rating: 4.6 },
    { id: 4, name: "Minar View Rooms", location: "Charminar View", price: 2500, vibe: "Iconic Landmark View", rating: 4.9 },
    { id: 5, name: "Deccan Roots", location: "Shalibanda", price: 2000, vibe: "Authentic Deccan", rating: 4.7 },
  ],
  food: [
    { id: 6, name: "Spice Route Stay", location: "Abids", price: 1700, vibe: "Foodie Heaven", rating: 4.6 },
    { id: 7, name: "Biryani House Stay", location: "Nampally", price: 2100, vibe: "Culinary Hub", rating: 4.8 },
    { id: 8, name: "Flavor Nest", location: "Malakpet", price: 1600, vibe: "Street Food Central", rating: 4.5 },
    { id: 9, name: "Taste Trail", location: "Madina Circle", price: 1900, vibe: "Chef's Delight", rating: 4.7 },
    { id: 10, name: "Nawabi Kitchen Stay", location: "Charminar", price: 2400, vibe: "Royal Dining Experience", rating: 4.9 },
  ],
  chill: [
    { id: 11, name: "Urban Nest", location: "Banjara Hills", price: 3000, vibe: "Modern Luxe", rating: 4.8 },
    { id: 12, name: "Hillside Retreat", location: "Jubilee Hills", price: 3500, vibe: "Panoramic Serenity", rating: 4.9 },
    { id: 13, name: "Café Corner Stay", location: "Film Nagar", price: 2800, vibe: "Artsy & Vibrant", rating: 4.7 },
    { id: 14, name: "Skyline Studio", location: "Madhapur", price: 3200, vibe: "Tech-Chic Vibes", rating: 4.8 },
    { id: 15, name: "Zen Den", location: "Gachibowli", price: 2700, vibe: "Minimal & Peaceful", rating: 4.6 },
  ],
  adventure: [
    { id: 16, name: "Film City Stay", location: "Ramoji Film City", price: 2600, vibe: "Cinematic Adventure", rating: 4.7 },
    { id: 17, name: "Adventure Base", location: "Ramoji", price: 2000, vibe: "Thrill Seeker HQ", rating: 4.6 },
    { id: 18, name: "Travel Tribe", location: "Outer Ring Road", price: 1800, vibe: "Backpacker Social", rating: 4.5 },
    { id: 19, name: "Explorer Hub", location: "Shamshabad", price: 2200, vibe: "Gateway to Discovery", rating: 4.7 },
    { id: 20, name: "Reel Life Stay", location: "Film City", price: 3000, vibe: "Blockbuster Living", rating: 4.8 },
  ],
  spiritual: [
    { id: 21, name: "Peaceful Abode", location: "Birla Mandir Area", price: 1600, vibe: "Sacred Calm", rating: 4.6 },
    { id: 22, name: "Divine Stay", location: "Necklace Road", price: 1900, vibe: "Spiritual Retreat", rating: 4.7 },
    { id: 23, name: "Serenity Rooms", location: "Hussain Sagar", price: 2100, vibe: "Lakeside Meditation", rating: 4.8 },
    { id: 24, name: "Soul Nest", location: "Tank Bund", price: 1800, vibe: "Inner Peace", rating: 4.5 },
    { id: 25, name: "Sacred Stay", location: "Secunderabad", price: 2000, vibe: "Mindful Living", rating: 4.7 },
  ],
};

const EXPLORE_DATA = {
  cultural: {
    icon: "🏛️",
    color: "#6C63FF",
    places: ["Charminar", "Golconda Fort", "Qutb Shahi Tombs", "Salar Jung Museum", "Chowmahalla Palace"],
    guides: GUIDES.filter(g => g.category === "culture"),
    stays: STAYS.cultural.slice(0, 3),
  },
  food: {
    icon: "🍛",
    color: "#FF7A18",
    places: ["Shadab Hotel", "Paradise Biryani", "Bawarchi", "Pista House", "Nimrah Café"],
    guides: GUIDES.filter(g => g.category === "food"),
    stays: STAYS.food.slice(0, 3),
  },
  chill: {
    icon: "☕",
    color: "#00C9A7",
    places: ["HiLIFE Banjara Hills", "Jubilee Hills Cafes", "Gachibowli Lake", "Hussain Sagar", "Lumbini Park"],
    guides: GUIDES.filter(g => g.category === "chill"),
    stays: STAYS.chill.slice(0, 3),
  },
  adventure: {
    icon: "🎢",
    color: "#FFD93D",
    places: ["Ramoji Film City", "Snow World", "Wonderla", "Rock Climbing Moula Ali", "Ameenpur Lake Trek"],
    guides: GUIDES.filter(g => g.category === "adventure"),
    stays: STAYS.adventure.slice(0, 3),
  },
  spiritual: {
    icon: "🪔",
    color: "#FF6B9D",
    places: ["Birla Mandir", "Mecca Masjid", "Chilkur Balaji", "Sanghi Temple", "Buddha Statue"],
    guides: GUIDES.filter(g => g.category === "spiritual"),
    stays: STAYS.spiritual.slice(0, 3),
  },
};

function generateItinerary(interests, budget, style) {
  const itineraryTemplates = {
    culture: [
      { time: "8:00 AM", title: "Charminar at Sunrise", desc: "Beat the crowds at this 400-year-old icon. The morning light is magical.", category: "cultural", duration: "2 hrs", img: "https://images.unsplash.com/photo-1599030497656-41ae7c4b4cff?w=400&q=80" },
      { time: "10:30 AM", title: "Laad Bazaar Exploration", desc: "Hyderabad's famous bangle market — a riot of colour and culture.", category: "cultural", duration: "1.5 hrs", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
      { time: "1:00 PM", title: "Shadab Hotel Biryani", desc: "World-famous Hyderabadi dum biryani — a non-negotiable.", category: "food", duration: "1 hr", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80" },
      { time: "3:00 PM", title: "Salar Jung Museum", desc: "Asia's largest one-man collection. Allow at least 2 hours.", category: "cultural", duration: "2.5 hrs", img: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&q=80" },
      { time: "6:30 PM", title: "Chowmahalla Palace at Dusk", desc: "The Nizam's palace glows gold at sunset. Unmissable.", category: "cultural", duration: "1.5 hrs", img: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&q=80" },
    ],
    food: [
      { time: "8:00 AM", title: "Nimrah Café Breakfast", desc: "Iconic Irani chai and Osmania biscuits at the original Nimrah.", category: "food", duration: "1 hr", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80" },
      { time: "10:00 AM", title: "Old City Street Food Walk", desc: "Haleem, Lukhmi, Double Ka Meetha — let Rahul guide you.", category: "food", duration: "2 hrs", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80" },
      { time: "1:30 PM", title: "Bawarchi Dum Biryani", desc: "A pilgrimage for every foodie. The best biryani in the city, full stop.", category: "food", duration: "1 hr", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80" },
      { time: "4:00 PM", title: "Pista House Haleem", desc: "GI-tagged Hyderabadi Haleem. The slow-cooked stew of legends.", category: "food", duration: "45 min", img: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&q=80" },
      { time: "7:00 PM", title: "Paradise Dinner Experience", desc: "End the day at the institution that made Hyderabad biryani famous worldwide.", category: "food", duration: "1.5 hrs", img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80" },
    ],
    chill: [
      { time: "9:00 AM", title: "Café Coffee Day, Banjara Hills", desc: "Start slow with a lake view and a great espresso.", category: "chill", duration: "1 hr", img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80" },
      { time: "11:00 AM", title: "Hussain Sagar Morning Walk", desc: "The Buddha statue and the lake breeze. Pure zen.", category: "chill", duration: "1.5 hrs", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
      { time: "1:30 PM", title: "Jubilee Hills Lunch", desc: "Trendy rooftop dining with Hyderabad's glam crowd.", category: "chill", duration: "1.5 hrs", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80" },
      { time: "4:00 PM", title: "Lumbini Park Sunset", desc: "Lazy evening by the lake. Grab kulfi from the stalls.", category: "chill", duration: "2 hrs", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80" },
      { time: "7:00 PM", title: "Rooftop Bar, Madhapur", desc: "The city lights, a cocktail, and good company. That's Hyderabad.", category: "chill", duration: "2 hrs", img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80" },
    ],
  };

  const primaryInterest = interests[0] || "culture";
  const template = itineraryTemplates[primaryInterest] || itineraryTemplates.culture;

  const morning = template.slice(0, 2);
  const afternoon = template.slice(2, 4);
  const evening = template.slice(4, 5);

  return [
    {
      day: 1, title: "Day 1 — Arrival & First Impressions", unlocked: true, score: 0,
      activities: { morning, afternoon, evening },
      suggestedGuide: GUIDES[0], suggestedStay: STAYS.cultural[0],
    },
    {
      day: 2, title: "Day 2 — Deep Dive", unlocked: false, score: 0,
      activities: {
        morning: itineraryTemplates.food.slice(0, 2),
        afternoon: itineraryTemplates.food.slice(2, 4),
        evening: itineraryTemplates.food.slice(4, 5),
      },
      suggestedGuide: GUIDES[2], suggestedStay: STAYS.food[0],
    },
    {
      day: 3, title: "Day 3 — Chill & Depart", unlocked: false, score: 0,
      activities: {
        morning: itineraryTemplates.chill.slice(0, 2),
        afternoon: itineraryTemplates.chill.slice(2, 4),
        evening: itineraryTemplates.chill.slice(4, 5),
      },
      suggestedGuide: GUIDES[1], suggestedStay: STAYS.chill[0],
    },
  ];
}

const AI_MESSAGES = [
  { id: 1, role: "ai", text: "🕌 Welcome to Charminar! You're standing at the heart of 400 years of history. This monument was built in 1591 by Sultan Muhammad Quli Qutb Shah — legend says he prayed here for an end to a deadly plague." },
  { id: 2, role: "ai", text: "💡 Pro tip: Look up at the four minarets — each one is exactly 56 metres tall. The architecture blends Islamic, Persian and Hindu styles. Notice the lotus motif? That's the Hindu influence.", delay: 2000 },
  { id: 3, role: "ai", text: "⚠️ Weather Alert: Light rain expected in 20 minutes. I've reshuffled your afternoon — we'll visit the covered Laad Bazaar first, then Charminar after the shower. Better light for photos anyway! 📸", type: "weather", delay: 5000 },
  { id: 4, role: "ai", text: "🔥 Crowd Alert: Salar Jung Museum is packed right now — wait time is ~45 mins. I found an alternative: Chowmahalla Palace has almost no queue and it's equally stunning. Want to swap?", type: "crowd", delay: 9000 },
];

const BADGES = [
  { id: "explorer", name: "Explorer", icon: "🗺️", desc: "Visited 3+ locations", earned: true, color: "#6C63FF" },
  { id: "foodie", name: "Foodie", icon: "🍛", desc: "Tried 5 local dishes", earned: true, color: "#FF7A18" },
  { id: "historian", name: "Historian", icon: "🏛️", desc: "Completed cultural tour", earned: false, color: "#00C9A7" },
  { id: "nightowl", name: "Night Owl", icon: "🦉", desc: "Explored after 9 PM", earned: false, color: "#FF6B9D" },
  { id: "streaker", name: "7-Day Streak", icon: "🔥", desc: "Used app 7 days in a row", earned: false, color: "#FFD93D" },
];

// ─── STYLES ────────────────────────────────────────────────────────────────────

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Satoshi:wght@300;400;500;600;700&display=swap');
  
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  
  :root {
    --primary: #6C63FF;
    --secondary: #FF7A18;
    --accent: #00C9A7;
    --bg: #0A0B1E;
    --surface: rgba(255,255,255,0.06);
    --surface-hover: rgba(255,255,255,0.1);
    --border: rgba(255,255,255,0.12);
    --text: #F0F0FF;
    --text-muted: rgba(240,240,255,0.55);
    --radius: 20px;
    --radius-sm: 12px;
  }

  body { 
    font-family: 'Satoshi', sans-serif; 
    background: var(--bg); 
    color: var(--text); 
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
  
  .app-shell {
    max-width: 420px;
    margin: 0 auto;
    min-height: 100vh;
    position: relative;
    background: linear-gradient(145deg, #0A0B1E 0%, #12103A 50%, #0D1A2E 100%);
    overflow: hidden;
  }

  .screen { 
    padding: 0 0 90px 0; 
    min-height: 100vh; 
    animation: fadeUp 0.35s cubic-bezier(0.25,0.46,0.45,0.94) both;
  }

  @keyframes fadeUp { from { opacity:0; transform: translateY(16px); } to { opacity:1; transform: translateY(0); } }
  @keyframes pulse-ring { 0% { transform:scale(1); opacity:0.6; } 100% { transform:scale(1.8); opacity:0; } }
  @keyframes shimmer { 0% {background-position:-200% 0} 100% {background-position:200% 0} }
  @keyframes floatUp { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-6px); } }
  @keyframes spin { to { transform:rotate(360deg); } }
  @keyframes slideIn { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
  @keyframes pop { 0% { transform:scale(0.8); opacity:0; } 70% { transform:scale(1.05); } 100% { transform:scale(1); opacity:1; } }
  @keyframes gradientShift { 0%,100% { background-position:0% 50%; } 50% { background-position:100% 50%; } }
  @keyframes unlock { 0% {transform:scale(1)} 30% {transform:scale(1.2)} 60% {transform:scale(0.95)} 100% {transform:scale(1)} }

  .glass { 
    background: var(--surface); 
    backdrop-filter: blur(20px); 
    border: 1px solid var(--border); 
    border-radius: var(--radius); 
  }

  .glass-strong {
    background: rgba(255,255,255,0.08);
    backdrop-filter: blur(30px);
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: var(--radius);
  }

  .gradient-text { 
    background: linear-gradient(135deg, #6C63FF, #00C9A7, #FF7A18);
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: gradientShift 4s ease infinite;
  }

  .btn-primary {
    background: linear-gradient(135deg, var(--primary), #8B5CF6);
    color: white;
    border: none;
    padding: 14px 28px;
    border-radius: 100px;
    font-family: 'Satoshi', sans-serif;
    font-weight: 700;
    font-size: 15px;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
    box-shadow: 0 8px 32px rgba(108,99,255,0.45);
    letter-spacing: 0.3px;
  }
  .btn-primary:active { transform: scale(0.96); }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(108,99,255,0.6); }

  .btn-secondary {
    background: transparent;
    color: var(--text);
    border: 1.5px solid var(--border);
    padding: 12px 24px;
    border-radius: 100px;
    font-family: 'Satoshi', sans-serif;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .btn-secondary:hover { background: var(--surface-hover); border-color: rgba(255,255,255,0.25); }

  .chip {
    padding: 8px 16px;
    border-radius: 100px;
    border: 1.5px solid var(--border);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.34,1.56,0.64,1);
    background: var(--surface);
    white-space: nowrap;
  }
  .chip.active {
    background: linear-gradient(135deg, var(--primary), #8B5CF6);
    border-color: transparent;
    color: white;
    box-shadow: 0 4px 16px rgba(108,99,255,0.4);
    transform: scale(1.05);
  }

  .slider-track {
    width: 100%;
    -webkit-appearance: none;
    height: 5px;
    border-radius: 10px;
    background: linear-gradient(to right, var(--primary) 0%, var(--primary) var(--val, 60%), rgba(255,255,255,0.15) var(--val, 60%), rgba(255,255,255,0.15) 100%);
    outline: none;
    cursor: pointer;
  }
  .slider-track::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 22px; height: 22px;
    border-radius: 50%;
    background: white;
    box-shadow: 0 2px 12px rgba(108,99,255,0.6);
    cursor: pointer;
    transition: transform 0.2s;
  }
  .slider-track::-webkit-slider-thumb:active { transform: scale(1.3); }

  .bottom-nav {
    position: fixed;
    bottom: 0; left: 50%;
    transform: translateX(-50%);
    width: 100%; max-width: 420px;
    background: rgba(10,11,30,0.92);
    backdrop-filter: blur(20px);
    border-top: 1px solid var(--border);
    padding: 10px 4px 14px;
    display: flex;
    justify-content: space-around;
    align-items: center;
    z-index: 100;
  }
  .nav-item {
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    cursor: pointer; transition: all 0.2s cubic-bezier(0.34,1.56,0.64,1);
    padding: 4px 8px; border-radius: 12px; min-width: 48px;
  }
  .nav-item:active { transform: scale(0.9); }
  .nav-item .nav-icon { font-size: 20px; transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1); }
  .nav-item.active .nav-icon { transform: scale(1.2) translateY(-2px); }
  .nav-item .nav-label { font-size: 10px; font-weight: 600; color: var(--text-muted); transition: color 0.2s; }
  .nav-item.active .nav-label { color: var(--primary); }
  .nav-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--primary); margin-top: 1px; opacity: 0; transition: opacity 0.2s; }
  .nav-item.active .nav-dot { opacity: 1; }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    transition: all 0.25s ease;
  }
  .card:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(0,0,0,0.4); }

  .section-title {
    font-family: 'Clash Display', sans-serif;
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 16px;
  }
  
  .tag {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 100px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .skeleton {
    background: linear-gradient(90deg, rgba(255,255,255,0.06) 25%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.06) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 8px;
  }

  .progress-bar {
    height: 6px;
    border-radius: 100px;
    background: rgba(255,255,255,0.1);
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    border-radius: 100px;
    background: linear-gradient(90deg, var(--primary), var(--accent));
    transition: width 0.8s cubic-bezier(0.25,0.46,0.45,0.94);
  }
  
  .rating-star { color: #FFD93D; font-size: 12px; }
  
  .scroll-x { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px; scrollbar-width: none; }
  .scroll-x::-webkit-scrollbar { display: none; }

  .input-field {
    width: 100%;
    background: rgba(255,255,255,0.06);
    border: 1.5px solid var(--border);
    border-radius: var(--radius-sm);
    color: var(--text);
    padding: 14px 16px;
    font-size: 15px;
    font-family: 'Satoshi', sans-serif;
    font-weight: 500;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
  }
  .input-field:focus { border-color: var(--primary); background: rgba(108,99,255,0.08); }

  .alert-banner {
    border-radius: var(--radius-sm);
    padding: 12px 16px;
    font-size: 13px;
    font-weight: 600;
    animation: slideIn 0.35s ease;
    display: flex; align-items: flex-start; gap: 10px;
  }
  .alert-weather { background: rgba(0,193,209,0.15); border: 1px solid rgba(0,193,209,0.3); }
  .alert-crowd { background: rgba(255,122,24,0.15); border: 1px solid rgba(255,122,24,0.3); }

  .float { animation: floatUp 3s ease-in-out infinite; }

  .day-node {
    position: relative;
    display: flex; align-items: center; gap: 16px;
    cursor: pointer;
  }
  .day-node-circle {
    width: 64px; height: 64px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 24px;
    position: relative;
    z-index: 2;
    transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
    flex-shrink: 0;
  }
  .day-node-circle.unlocked {
    background: linear-gradient(135deg, var(--primary), #8B5CF6);
    box-shadow: 0 8px 32px rgba(108,99,255,0.5);
  }
  .day-node-circle.locked {
    background: rgba(255,255,255,0.06);
    border: 2px dashed rgba(255,255,255,0.2);
  }
  .day-node-circle:hover.unlocked { transform: scale(1.1); }
  .day-node-connector {
    position: absolute;
    left: 31px; top: 100%;
    width: 2px; height: 40px;
    background: linear-gradient(to bottom, rgba(108,99,255,0.5), rgba(108,99,255,0.1));
  }

  .chat-bubble {
    max-width: 85%;
    padding: 12px 16px;
    border-radius: 18px;
    font-size: 14px;
    line-height: 1.5;
    animation: pop 0.35s cubic-bezier(0.34,1.56,0.64,1) both;
  }
  .chat-bubble.ai {
    background: rgba(108,99,255,0.2);
    border: 1px solid rgba(108,99,255,0.3);
    border-bottom-left-radius: 4px;
    align-self: flex-start;
  }
  .chat-bubble.user {
    background: linear-gradient(135deg, var(--primary), #8B5CF6);
    border-bottom-right-radius: 4px;
    align-self: flex-end;
  }
  .typing-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: rgba(255,255,255,0.6);
    animation: floatUp 1.2s ease-in-out infinite;
  }
  .typing-dot:nth-child(2) { animation-delay: 0.2s; }
  .typing-dot:nth-child(3) { animation-delay: 0.4s; }
`;

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function StarRating({ rating }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
      <span className="rating-star">★</span>
      <span style={{ fontSize: 13, fontWeight: 700 }}>{rating}</span>
    </span>
  );
}

function GuideCard({ guide, compact = false }) {
  const [booked, setBooked] = useState(false);
  return (
    <div className="card" style={{ padding: compact ? "14px" : "18px", minWidth: compact ? "220px" : "auto" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: compact ? 10 : 14 }}>
        <div style={{
          width: 52, height: 52, borderRadius: "50%", flexShrink: 0,
          background: `linear-gradient(135deg, ${guide.color}33, ${guide.color}88)`,
          border: `2px solid ${guide.color}66`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, fontWeight: 700, color: guide.color,
        }}>{guide.avatar}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{guide.name}</div>
            <span className="tag" style={{ background: `${guide.color}22`, color: guide.color, fontSize: 10 }}>{guide.badge}</span>
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{guide.specialty}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
            <StarRating rating={guide.rating} />
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>({guide.reviews})</span>
          </div>
        </div>
      </div>
      {!compact && (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
            {guide.languages.map(l => (
              <span key={l} style={{ fontSize: 11, padding: "3px 8px", borderRadius: 100, background: "rgba(255,255,255,0.07)", color: "var(--text-muted)", fontWeight: 600 }}>{l}</span>
            ))}
            <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 100, background: "rgba(255,255,255,0.07)", color: "var(--text-muted)", fontWeight: 600 }}>{guide.style}</span>
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>📍 {guide.areas}</div>
        </>
      )}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <span style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 20, fontWeight: 700 }}>₹{guide.price}</span>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>/hour</span>
        </div>
        <button className="btn-primary" style={{ padding: "10px 20px", fontSize: 13, background: booked ? "linear-gradient(135deg, #00C9A7, #00A896)" : undefined }}
          onClick={() => setBooked(!booked)}>
          {booked ? "✓ Booked!" : "Book Now"}
        </button>
      </div>
    </div>
  );
}

function StayCard({ stay, compact = false }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="card" style={{ minWidth: compact ? "200px" : "auto" }}>
      <div style={{ height: compact ? 100 : 140, background: `linear-gradient(135deg, rgba(108,99,255,0.3), rgba(0,201,167,0.3))`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80)`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.5 }} />
        <div style={{ position: "absolute", top: 10, right: 10 }}>
          <button onClick={() => setSaved(!saved)} style={{ background: "rgba(0,0,0,0.4)", border: "none", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 16 }}>
            {saved ? "❤️" : "🤍"}
          </button>
        </div>
        <div style={{ position: "absolute", bottom: 10, left: 12 }}>
          <span className="tag" style={{ background: "rgba(0,0,0,0.6)", color: "white", backdropFilter: "blur(10px)" }}>{stay.vibe}</span>
        </div>
      </div>
      <div style={{ padding: compact ? "10px 12px" : "14px 16px" }}>
        <div style={{ fontWeight: 700, fontSize: compact ? 13 : 15, marginBottom: 4 }}>{stay.name}</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: compact ? 8 : 10 }}>📍 {stay.location}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontFamily: "'Clash Display', sans-serif", fontSize: compact ? 16 : 20, fontWeight: 700 }}>₹{stay.price.toLocaleString()}</span>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>/night</span>
          </div>
          {!compact && <button className="btn-secondary" style={{ padding: "8px 16px", fontSize: 12 }}>View Details</button>}
        </div>
      </div>
    </div>
  );
}

function ActivityCard({ activity, onStartLiveGuide }) {
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <div style={{ height: 130, position: "relative", overflow: "hidden" }}>
        <img src={activity.img} alt={activity.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }} />
        <div style={{ position: "absolute", bottom: 10, left: 12, right: 12, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span style={{ fontWeight: 700, color: "white", fontSize: 15 }}>{activity.title}</span>
          <span className="tag" style={{ background: "rgba(108,99,255,0.8)", color: "white" }}>{activity.time}</span>
        </div>
      </div>
      <div style={{ padding: "12px 14px" }}>
        <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5, marginBottom: 12 }}>{activity.desc}</p>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn-primary" style={{ flex: 1, padding: "10px 12px", fontSize: 12 }} onClick={onStartLiveGuide}>
            🎙️ Live Guide
          </button>
          <button className="btn-secondary" style={{ flex: 1, padding: "10px 12px", fontSize: 12 }}>
            👤 Book Guide
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SCREENS ──────────────────────────────────────────────────────────────────

function HomeScreen({ onGenerate }) {
  const [destination, setDestination] = useState("Hyderabad");
  const [budget, setBudget] = useState(5000);
  const [style, setStyle] = useState("explorer");
  const [interests, setInterests] = useState(["culture", "food"]);
  const [loading, setLoading] = useState(false);

  const toggleInterest = (i) => setInterests(p => p.includes(i) ? p.filter(x => x !== i) : [...p, i]);
  const interestList = [
    { key: "culture", label: "🏛️ Culture" }, { key: "food", label: "🍛 Food" },
    { key: "chill", label: "☕ Chill" }, { key: "adventure", label: "🎢 Adventure" },
    { key: "spiritual", label: "🪔 Spiritual" },
  ];
  const styleList = ["Explorer", "Foodie", "Pilgrim", "Backpacker", "Luxury"];

  const handleGenerate = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    onGenerate(interests, budget, style);
  };

  return (
    <div className="screen" style={{ padding: "0 0 90px 0" }}>
      {/* Hero */}
      <div style={{ position: "relative", padding: "60px 20px 40px", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.25) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: -40, left: -60, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,201,167,0.2) 0%, transparent 70%)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, var(--primary), var(--accent))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌍</div>
            <span style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 22, fontWeight: 700 }} className="gradient-text">RoamAI</span>
          </div>
          <h1 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 34, fontWeight: 700, lineHeight: 1.1, marginBottom: 10 }}>
            Your AI<br />Travel Companion
          </h1>
          <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.5 }}>Adaptive itineraries, local guides & authentic stays — all in one place.</p>
        </div>
      </div>

      <div style={{ padding: "0 20px" }}>
        {/* Destination */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Destination</label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 18 }}>📍</span>
            <input className="input-field" value={destination} onChange={e => setDestination(e.target.value)} style={{ paddingLeft: 44 }} />
          </div>
        </div>

        {/* Budget */}
        <div style={{ marginBottom: 20 }} className="glass" style={{ padding: 18, borderRadius: 16, marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase" }}>Daily Budget</label>
            <span style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 18, fontWeight: 700 }}>₹{budget.toLocaleString()}</span>
          </div>
          <input type="range" min={1000} max={20000} step={500} value={budget}
            onChange={e => setBudget(+e.target.value)}
            className="slider-track"
            style={{ "--val": `${((budget - 1000) / 19000) * 100}%` }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>₹1K Budget</span>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>₹20K Premium</span>
          </div>
        </div>

        {/* Travel Style */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 10 }}>Travel Style</label>
          <div className="scroll-x">
            {styleList.map(s => (
              <button key={s} className={`chip ${style === s.toLowerCase() ? "active" : ""}`} onClick={() => setStyle(s.toLowerCase())}>{s}</button>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div style={{ marginBottom: 28 }}>
          <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 10 }}>Interests</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {interestList.map(({ key, label }) => (
              <button key={key} className={`chip ${interests.includes(key) ? "active" : ""}`} onClick={() => toggleInterest(key)}>{label}</button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <button className="btn-primary" style={{ width: "100%", padding: "16px", fontSize: 16, marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
          onClick={handleGenerate} disabled={loading}>
          {loading ? (
            <>
              <div style={{ width: 20, height: 20, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              Crafting your perfect trip...
            </>
          ) : "✨ Generate Trip"}
        </button>
        <button className="btn-secondary" style={{ width: "100%", padding: "14px", fontSize: 14 }}
          onClick={handleGenerate}>
          🎲 Surprise Me
        </button>

        {/* Quick Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 24 }}>
          {[{ n: "12K+", l: "Travellers" }, { n: "500+", l: "Local Guides" }, { n: "4.9★", l: "Rating" }].map(({ n, l }) => (
            <div key={l} className="glass" style={{ padding: "14px 10px", textAlign: "center" }}>
              <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 20, fontWeight: 700 }}>{n}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ItineraryScreen({ itinerary, onDaySelect, onStartLiveGuide }) {
  const [unlockedDays, setUnlockedDays] = useState([0]);
  const progress = (unlockedDays.length / itinerary.length) * 100;

  const handleDayClick = (idx) => {
    if (unlockedDays.includes(idx)) {
      onDaySelect(itinerary[idx]);
    } else if (unlockedDays.includes(idx - 1)) {
      setUnlockedDays(p => [...p, idx]);
    }
  };

  return (
    <div className="screen" style={{ padding: "24px 20px 90px" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Your Journey 🗺️</h2>
        <p style={{ fontSize: 14, color: "var(--text-muted)" }}>3-Day Hyderabad Adventure</p>
      </div>

      {/* Progress */}
      <div className="glass" style={{ padding: "16px 18px", marginBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Trip Progress</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>{Math.round(progress)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
          {[{ icon: "🏆", val: `${unlockedDays.length * 2}`, label: "Activities" }, { icon: "⚡", val: `${unlockedDays.length * 150}`, label: "XP Earned" }, { icon: "🎯", val: `${3 - unlockedDays.length}`, label: "Days Left" }].map(({ icon, val, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 16 }}>{icon}</div>
              <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 16, fontWeight: 700 }}>{val}</div>
              <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Candy Crush Path */}
      <div style={{ position: "relative", paddingLeft: 10 }}>
        {itinerary.map((day, idx) => {
          const isUnlocked = unlockedDays.includes(idx);
          const canUnlock = !isUnlocked && unlockedDays.includes(idx - 1);
          const emojis = ["🏛️", "🍛", "☕"];
          return (
            <div key={day.day} style={{ marginBottom: idx < itinerary.length - 1 ? 0 : 0, position: "relative" }}>
              <div className="day-node" onClick={() => handleDayClick(idx)} style={{ marginBottom: 8 }}>
                <div style={{ position: "relative" }}>
                  <div className={`day-node-circle ${isUnlocked ? "unlocked" : "locked"}`} style={{ opacity: canUnlock ? 0.7 : 1 }}>
                    {isUnlocked ? emojis[idx] : canUnlock ? "🔓" : "🔒"}
                  </div>
                  {idx < itinerary.length - 1 && (
                    <div className="day-node-connector" style={{ background: isUnlocked ? "linear-gradient(to bottom, rgba(108,99,255,0.8), rgba(108,99,255,0.2))" : "linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.05))" }} />
                  )}
                  {isUnlocked && (
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: "50%", border: "2px solid var(--primary)", animation: "pulse-ring 2s ease-out infinite" }} />
                  )}
                </div>

                <div className={`glass ${isUnlocked ? "glass-strong" : ""}`} style={{ flex: 1, padding: "14px 16px", cursor: isUnlocked ? "pointer" : "default" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{day.title}</div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                        {isUnlocked ? `${Object.values(day.activities).flat().length} activities` : canUnlock ? "Tap to unlock!" : "Complete previous day"}
                      </div>
                    </div>
                    {isUnlocked && <span style={{ fontSize: 20 }}>›</span>}
                  </div>
                  {isUnlocked && (
                    <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                      <span className="tag" style={{ background: "rgba(108,99,255,0.2)", color: "#A78BFA", fontSize: 10 }}>🎙️ AI Guide Active</span>
                      <span className="tag" style={{ background: "rgba(0,201,167,0.2)", color: "var(--accent)", fontSize: 10 }}>✓ Stays Matched</span>
                    </div>
                  )}
                </div>
              </div>
              {idx < itinerary.length - 1 && <div style={{ marginLeft: 31, marginBottom: 8, height: 32 }} />}
            </div>
          );
        })}
      </div>

      {/* AI Tip */}
      <div className="glass" style={{ padding: "16px", marginTop: 16, borderLeft: "3px solid var(--primary)" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--primary)", marginBottom: 6 }}>💡 RoamAI Tip</div>
        <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5 }}>Complete Day 1 to unlock personalised guide & stay recommendations for Day 2. Your AI adapts the plan as you go!</p>
      </div>
    </div>
  );
}

function DayDetailScreen({ day, onBack, onStartLiveGuide, onViewGuides }) {
  const allActivities = [
    ...day.activities.morning.map(a => ({ ...a, session: "Morning" })),
    ...day.activities.afternoon.map(a => ({ ...a, session: "Afternoon" })),
    ...(day.activities.evening || []).map(a => ({ ...a, session: "Evening" })),
  ];

  return (
    <div className="screen" style={{ padding: "0 0 90px" }}>
      <div style={{ padding: "20px 20px 16px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "var(--surface)", border: "1px solid var(--border)", width: 38, height: 38, borderRadius: "50%", cursor: "pointer", fontSize: 16, flexShrink: 0 }}>←</button>
        <div>
          <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 20, fontWeight: 700 }}>{day.title}</h2>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{allActivities.length} curated experiences</p>
        </div>
      </div>

      <div style={{ padding: "0 20px" }}>
        {["Morning", "Afternoon", "Evening"].map(session => {
          const acts = allActivities.filter(a => a.session === session);
          if (!acts.length) return null;
          return (
            <div key={session} style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 18 }}>{ { Morning: "🌅", Afternoon: "☀️", Evening: "🌆" }[session]}</span>
                <span style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 16, fontWeight: 700 }}>{session}</span>
              </div>
              {acts.map(a => <ActivityCard key={a.title} activity={a} onStartLiveGuide={() => onStartLiveGuide(a)} />)}
            </div>
          );
        })}

        {/* Suggested Guide */}
        {day.suggestedGuide && (
          <div style={{ marginBottom: 20 }}>
            <div className="section-title" style={{ fontSize: 16 }}>🎯 Recommended Guide for Today</div>
            <GuideCard guide={day.suggestedGuide} />
          </div>
        )}

        {/* Suggested Stay */}
        {day.suggestedStay && (
          <div>
            <div className="section-title" style={{ fontSize: 16 }}>🏠 Tonight's Recommended Stay</div>
            <StayCard stay={day.suggestedStay} />
          </div>
        )}
      </div>
    </div>
  );
}

function LiveGuideScreen({ activity, onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgIdx, setMsgIdx] = useState(0);
  const [tired, setTired] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages([{
        id: Date.now(), role: "ai",
        text: `🎙️ Welcome! I'm your RoamAI guide for ${activity?.title || "today's adventure"}. Let me tell you something fascinating...`,
      }]);
      setMsgIdx(1);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (msgIdx < AI_MESSAGES.length) {
      const msg = AI_MESSAGES[msgIdx];
      const timer = setTimeout(() => {
        setTyping(true);
        setTimeout(() => {
          setTyping(false);
          setMessages(p => [...p, { id: Date.now(), ...msg }]);
          setMsgIdx(i => i + 1);
        }, 1500);
      }, msg.delay || 3000);
      return () => clearTimeout(timer);
    }
  }, [msgIdx]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(p => [...p, { id: Date.now(), role: "user", text: userMsg }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const responses = [
        "Great question! Hyderabad's Old City is a fascinating blend of Mughal and Qutb Shahi architecture. The narrow lanes have stories from 430+ years of history.",
        "I love your curiosity! The best time to explore this area is early morning or evening — the light is perfect and it's less crowded.",
        "Fun fact: The Charminar was built to mark the end of a deadly plague. Sultan Quli Qutb Shah promised to build a mosque if the city was saved. And here it stands!",
        "You're asking like a true explorer! Let me add a hidden gem to your plan — just around the corner is a 200-year-old attar (perfume) shop that still uses traditional methods.",
      ];
      setMessages(p => [...p, { id: Date.now(), role: "ai", text: responses[Math.floor(Math.random() * responses.length)] }]);
    }, 1800);
  };

  const handleTired = () => {
    setTired(true);
    setMessages(p => [...p, { id: Date.now(), role: "user", text: "I'm feeling tired 😴" }]);
    setTimeout(() => {
      setMessages(p => [...p, {
        id: Date.now(), role: "ai",
        text: "No worries at all! I've updated your afternoon plan. Swapping the museum visit for a relaxed rooftop tea session nearby — same neighbourhood, much less walking. Your body deserves a break! ☕",
      }]);
    }, 1500);
  };

  return (
    <div className="screen" style={{ display: "flex", flexDirection: "column", height: "100vh", padding: 0 }}>
      {/* Header */}
      <div style={{ padding: "20px 20px 14px", display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid var(--border)", background: "rgba(10,11,30,0.9)", backdropFilter: "blur(20px)" }}>
        <button onClick={onBack} style={{ background: "var(--surface)", border: "1px solid var(--border)", width: 36, height: 36, borderRadius: "50%", cursor: "pointer", fontSize: 16 }}>←</button>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, var(--primary), var(--accent))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, position: "relative" }}>
          🤖
          <div style={{ position: "absolute", bottom: 0, right: 0, width: 10, height: 10, borderRadius: "50%", background: "#00C9A7", border: "2px solid var(--bg)" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>RoamAI Guide</div>
          <div style={{ fontSize: 11, color: "var(--accent)" }}>● Live & Adaptive</div>
        </div>
        <span className="tag" style={{ background: "rgba(0,201,167,0.15)", color: "var(--accent)", fontSize: 10 }}>🔴 LIVE</span>
      </div>

      {/* Mood buttons */}
      <div style={{ padding: "10px 16px", display: "flex", gap: 8, borderBottom: "1px solid var(--border)", overflowX: "auto" }}>
        {[{ label: "😴 I'm tired", action: handleTired }, { label: "⚡ Speed up", action: () => {} }, { label: "🎲 Surprise me", action: () => {} }, { label: "🔄 Change plan", action: () => {} }].map(({ label, action }) => (
          <button key={label} className="chip" style={{ fontSize: 12 }} onClick={action}>{label}</button>
        ))}
      </div>

      {/* Chat */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 12, paddingBottom: 20 }}>
        {messages.map(msg => (
          <div key={msg.id}>
            {msg.type === "weather" && (
              <div className="alert-banner alert-weather" style={{ marginBottom: 8 }}>
                🌧️ <span>Weather alert detected — plan updated</span>
              </div>
            )}
            {msg.type === "crowd" && (
              <div className="alert-banner alert-crowd" style={{ marginBottom: 8 }}>
                👥 <span>High crowd detected — alternatives found</span>
              </div>
            )}
            <div style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              {msg.role === "ai" && (
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, var(--primary), var(--accent))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, marginRight: 8, flexShrink: 0, alignSelf: "flex-end" }}>🤖</div>
              )}
              <div className={`chat-bubble ${msg.role}`}>{msg.text}</div>
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, var(--primary), var(--accent))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
            <div className="chat-bubble ai" style={{ display: "flex", gap: 6, alignItems: "center", padding: "14px 18px" }}>
              <div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Connect to human guide */}
      <div style={{ padding: "10px 16px 0", borderTop: "1px solid var(--border)" }}>
        <button className="btn-secondary" style={{ width: "100%", padding: "12px", fontSize: 13, marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          👤 Connect to Human Guide — ₹499/hr
        </button>
      </div>

      {/* Input */}
      <div style={{ padding: "10px 16px 24px", display: "flex", gap: 10 }}>
        <input className="input-field" value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="Ask anything about this place..." style={{ flex: 1, padding: "12px 16px" }} />
        <button className="btn-primary" style={{ padding: "12px 18px", flexShrink: 0 }} onClick={sendMessage}>→</button>
      </div>
    </div>
  );
}

function ExploreScreen({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState("cultural");
  const categories = Object.entries(EXPLORE_DATA);

  return (
    <div className="screen" style={{ padding: "24px 20px 90px" }}>
      <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Explore Hyderabad</h2>
      <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 20 }}>Discover by your vibe</p>

      {/* Category tabs */}
      <div className="scroll-x" style={{ marginBottom: 24 }}>
        {categories.map(([key, data]) => (
          <button key={key} onClick={() => setActiveCategory(key)}
            className={`chip ${activeCategory === key ? "active" : ""}`}
            style={{ background: activeCategory === key ? `linear-gradient(135deg, ${data.color}, ${data.color}88)` : "var(--surface)", borderColor: activeCategory === key ? "transparent" : "var(--border)" }}>
            {data.icon} {key.charAt(0).toUpperCase() + key.slice(1)}
          </button>
        ))}
      </div>

      {(() => {
        const data = EXPLORE_DATA[activeCategory];
        return (
          <div style={{ animation: "fadeUp 0.3s ease" }}>
            {/* Places */}
            <div className="section-title">📍 Top Places</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
              {data.places.map((place, i) => (
                <div key={place} className="glass" style={{ padding: "14px", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 60, background: `radial-gradient(circle, ${data.color}22 0%, transparent 70%)` }} />
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{place}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Hyderabad</div>
                  <div style={{ fontSize: 20, position: "absolute", bottom: 10, right: 12, opacity: 0.6 }}>{data.icon}</div>
                </div>
              ))}
            </div>

            {/* Guides */}
            {data.guides.length > 0 && (
              <>
                <div className="section-title">👤 Available Guides</div>
                <div className="scroll-x" style={{ marginBottom: 24 }}>
                  {data.guides.map(g => <div key={g.id} style={{ minWidth: 260 }}><GuideCard guide={g} compact /></div>)}
                </div>
              </>
            )}

            {/* Stays */}
            <div className="section-title">🏠 Nearby Stays</div>
            <div className="scroll-x">
              {data.stays.map(s => <div key={s.id} style={{ minWidth: 200 }}><StayCard stay={s} compact /></div>)}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

function GuidesScreen() {
  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(600);
  const [minRating, setMinRating] = useState(4.0);
  const categories = ["all", "culture", "food", "chill", "spiritual", "adventure"];
  const filtered = GUIDES.filter(g =>
    (category === "all" || g.category === category) && g.price <= maxPrice && g.rating >= minRating
  );

  return (
    <div className="screen" style={{ padding: "24px 20px 90px" }}>
      <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Local Guides</h2>
      <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 20 }}>Verified experts who know every corner</p>

      {/* Filters */}
      <div className="glass" style={{ padding: "16px", marginBottom: 20 }}>
        <div className="scroll-x" style={{ marginBottom: 14 }}>
          {categories.map(c => (
            <button key={c} className={`chip ${category === c ? "active" : ""}`} onClick={() => setCategory(c)} style={{ fontSize: 12 }}>
              {c === "all" ? "All" : c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 700, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>Max ₹{maxPrice}/hr</div>
            <input type="range" min={199} max={600} step={50} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} className="slider-track" style={{ "--val": `${((maxPrice - 199) / 401) * 100}%` }} />
          </div>
          <div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 700, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>Min ★ {minRating}</div>
            <input type="range" min={4.0} max={5.0} step={0.1} value={minRating} onChange={e => setMinRating(+e.target.value)} className="slider-track" style={{ "--val": `${((minRating - 4) / 1) * 100}%` }} />
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 12, fontSize: 13, color: "var(--text-muted)" }}>{filtered.length} guide{filtered.length !== 1 ? "s" : ""} found</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map(g => <GuideCard key={g.id} guide={g} />)}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-muted)" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <div style={{ fontWeight: 700 }}>No guides match your filters</div>
            <div style={{ fontSize: 13, marginTop: 6 }}>Try adjusting your filters</div>
          </div>
        )}
      </div>
    </div>
  );
}

function StaysScreen() {
  const [category, setCategory] = useState("cultural");
  const [maxBudget, setMaxBudget] = useState(3500);
  const categories = Object.keys(STAYS);
  const stayList = STAYS[category] || [];
  const filtered = stayList.filter(s => s.price <= maxBudget);

  return (
    <div className="screen" style={{ padding: "24px 20px 90px" }}>
      <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Curated Stays</h2>
      <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 20 }}>Handpicked homes, matched to your vibe</p>

      <div className="glass" style={{ padding: "16px", marginBottom: 20 }}>
        <div className="scroll-x" style={{ marginBottom: 14 }}>
          {categories.map(c => (
            <button key={c} className={`chip ${category === c ? "active" : ""}`} onClick={() => setCategory(c)} style={{ fontSize: 12 }}>
              {{ cultural: "🏛️", food: "🍛", chill: "☕", adventure: "🎢", spiritual: "🪔" }[c]} {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>Max Budget</span>
            <span style={{ fontSize: 13, fontWeight: 700 }}>₹{maxBudget.toLocaleString()}/night</span>
          </div>
          <input type="range" min={1500} max={3500} step={100} value={maxBudget} onChange={e => setMaxBudget(+e.target.value)} className="slider-track" style={{ "--val": `${((maxBudget - 1500) / 2000) * 100}%` }} />
        </div>
      </div>

      <div style={{ marginBottom: 12, fontSize: 13, color: "var(--text-muted)" }}>{filtered.length} stay{filtered.length !== 1 ? "s" : ""} available</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map(s => <StayCard key={s.id} stay={s} />)}
      </div>
    </div>
  );
}

function ProfileScreen() {
  const [streakCount] = useState(4);
  return (
    <div className="screen" style={{ padding: "24px 20px 90px" }}>
      {/* Profile Header */}
      <div className="glass" style={{ padding: "24px 20px", marginBottom: 20, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -30, left: -30, width: 120, height: 120, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.3) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,201,167,0.2) 0%, transparent 70%)" }} />
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, var(--primary), var(--accent))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 12px", position: "relative" }}>
          🧳
          <div style={{ position: "absolute", bottom: 2, right: 2, background: "#00C9A7", borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, border: "2px solid var(--bg)" }}>✓</div>
        </div>
        <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Ravi Sharma</h2>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 14 }}>Explorer · Hyderabad</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[{ n: "8", l: "Trips" }, { n: "23", l: "Places" }, { n: streakCount + "🔥", l: "Day Streak" }].map(({ n, l }) => (
            <div key={l}>
              <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 22, fontWeight: 700 }}>{n}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="section-title">🏆 Badges & Rewards</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        {BADGES.map(badge => (
          <div key={badge.id} className="glass" style={{ padding: "14px 16px", opacity: badge.earned ? 1 : 0.45, transition: "all 0.3s ease" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: badge.earned ? `${badge.color}22` : "rgba(255,255,255,0.05)", border: `1.5px solid ${badge.earned ? badge.color + "55" : "var(--border)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
                {badge.icon}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{badge.name}</div>
                <div style={{ fontSize: 11, color: badge.earned ? badge.color : "var(--text-muted)" }}>{badge.earned ? "✓ Earned" : "Locked"}</div>
              </div>
            </div>
            <p style={{ fontSize: 11, color: "var(--text-muted)" }}>{badge.desc}</p>
          </div>
        ))}
      </div>

      {/* AI Trip Summary */}
      <div className="section-title">✨ AI Trip Summary</div>
      <div className="glass" style={{ padding: "18px", marginBottom: 20, borderLeft: "3px solid var(--accent)" }}>
        <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
          Based on your journeys, you're a <strong style={{ color: "var(--text)" }}>Culture-first explorer</strong> with a deep love for food. You prefer <strong style={{ color: "var(--text)" }}>morning starts, authentic local experiences</strong>, and avoid tourist traps. Your next recommended city: <strong style={{ color: "var(--primary)" }}>Mysuru</strong> 🏰
        </p>
      </div>

      {/* Recent Activity */}
      <div className="section-title">📍 Recent Activity</div>
      {[{ icon: "🏛️", text: "Visited Charminar", sub: "Yesterday · Old City", pts: "+50 XP" }, { icon: "🍛", text: "Completed Food Tour", sub: "2 days ago · Abids", pts: "+80 XP" }, { icon: "🎙️", text: "Used Live Guide", sub: "3 days ago · Golconda", pts: "+30 XP" }].map(({ icon, text, sub, pts }) => (
        <div key={text} className="glass" style={{ padding: "14px 16px", marginBottom: 10, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(108,99,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{text}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{sub}</div>
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>{pts}</span>
        </div>
      ))}
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: "home", icon: "🏠", label: "Home" },
  { id: "itinerary", icon: "🗺️", label: "Plan" },
  { id: "explore", icon: "🔍", label: "Explore" },
  { id: "guides", icon: "👤", label: "Guides" },
  { id: "stays", icon: "🏠", label: "Stays" },
  { id: "profile", icon: "👤", label: "Profile" },
];

export default function RoamAI() {
  const [tab, setTab] = useState("home");
  const [itinerary, setItinerary] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [liveGuideActivity, setLiveGuideActivity] = useState(null);

  const handleGenerate = useCallback((interests, budget, style) => {
    const plan = generateItinerary(interests, budget, style);
    setItinerary(plan);
    setTab("itinerary");
  }, []);

  const handleDaySelect = useCallback((day) => setSelectedDay(day), []);
  const handleStartLiveGuide = useCallback((activity) => setLiveGuideActivity(activity), []);

  // Full-screen overlays
  if (liveGuideActivity) {
    return (
      <>
        <style>{css}</style>
        <div className="app-shell">
          <LiveGuideScreen activity={liveGuideActivity} onBack={() => setLiveGuideActivity(null)} />
        </div>
      </>
    );
  }

  if (selectedDay) {
    return (
      <>
        <style>{css}</style>
        <div className="app-shell">
          <DayDetailScreen day={selectedDay} onBack={() => setSelectedDay(null)} onStartLiveGuide={handleStartLiveGuide} />
        </div>
      </>
    );
  }

  const renderScreen = () => {
    switch (tab) {
      case "home": return <HomeScreen onGenerate={handleGenerate} />;
      case "itinerary": return itinerary
        ? <ItineraryScreen itinerary={itinerary} onDaySelect={handleDaySelect} onStartLiveGuide={handleStartLiveGuide} />
        : <HomeScreen onGenerate={handleGenerate} />;
      case "explore": return <ExploreScreen onNavigate={setTab} />;
      case "guides": return <GuidesScreen />;
      case "stays": return <StaysScreen />;
      case "profile": return <ProfileScreen />;
      default: return <HomeScreen onGenerate={handleGenerate} />;
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="app-shell">
        {renderScreen()}
        <nav className="bottom-nav">
          {NAV_ITEMS.map(({ id, icon, label }) => (
            <div key={id} className={`nav-item ${tab === id ? "active" : ""}`} onClick={() => setTab(id)}>
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{label}</span>
              <div className="nav-dot" />
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
