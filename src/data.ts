// Data file for Galaxy Inn Guest House, Karachi

export interface Room {
  id: string;
  name: string;
  description: string;
  price: number; // in PKR
  capacity: number;
  bedType: string;
  size: string;
  image: string;
  features: string[];
  isPopular?: boolean;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  iconName: string; // Will match Lucide icon name
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Attraction {
  name: string;
  category: string;
  distance: string;
  description: string;
}

export const GUEST_HOUSE_INFO = {
  name: "Galaxy Inn Guest House",
  location: "A,46 Block C Gulshan e Jamal Near Airport, Agha Khan & Liaquat National Hospital, University Road Karachi, Pakistan",
  whatsappNumber: "+923097666333", // Guesthouse verified WhatsApp contact
  whatsappDisplay: "+92 309 7666333",
  phone: "+92 21 34567890",
  email: "galaxyinn.guesthouse@gmail.com",
  aboutShort: "Experience warm hospitality and premium comfort in the heart of Karachi. Located in Gulshan-e-Jamal, near the Airport, Aga Khan Hospital, and Liaquat National Hospital on main University Road, Galaxy Inn Guest House offers secure, fully-serviced accommodations with 24/7 power backup, high-speed internet, and customized services for families, corporate guests, and travelers.",
  checkInTime: "12:00 PM",
  checkOutTime: "11:00 AM",
};

export const ROOMS_DATA: Room[] = [
  {
    id: "standard-single",
    name: "Standard Single Suite",
    description: "Perfect for solo travelers or business professionals seeking a quiet, comfortable space to unwind after a busy day in the city.",
    price: 5500,
    capacity: 1,
    bedType: "1 Single Bed",
    size: "220 sq. ft.",
    image: "https://i.ibb.co/jZ5Jg94P/Whats-App-Image-2026-07-02-at-4-09-47-PM.jpg",
    features: ["Air Conditioning", "Free High-Speed Wi-Fi", "Smart TV", "Attached Modern Bath", "Daily Housekeeping"]
  },
  {
    id: "deluxe-double",
    name: "Deluxe Double Room",
    description: "Spacious and tastefully decorated, offering the perfect combination of luxury and utility for couples or small families visiting Karachi.",
    price: 8500,
    capacity: 2,
    bedType: "1 Queen Size Bed",
    size: "320 sq. ft.",
    image: "https://lh3.googleusercontent.com/d/1FXdp54dONfjcDzIOFdF6cZCIC_j7OqSJ",
    features: ["Split AC", "Fiber-Optic Wi-Fi", "LED TV with Netflix", "In-room Work Desk", "Attached Bath with Geyser", "Complimentary Breakfast"],
    isPopular: true
  },
  {
    id: "executive-suite",
    name: "Executive Royal Suite",
    description: "Our premium offering featuring a majestic king bed, a mini lounge seating area, and upscale decor. Crafted specifically for executive guests and families who desire the absolute best.",
    price: 12000,
    capacity: 3,
    bedType: "1 King Size Bed + Extra Mattress on request",
    size: "450 sq. ft.",
    image: "https://i.ibb.co/jZ5Jg94P/Whats-App-Image-2026-07-02-at-4-09-47-PM.jpg",
    features: ["Dedicated Seating Lounge", "Mini Fridge", "Complimentary Airport Pick/Drop", "Smart TV with Premium Cable", "Luxury Bath Amenities", "Traditional Breakfast"]
  }
];

export const AMENITIES_DATA: Amenity[] = [
  {
    id: "generator",
    name: "24/7 Power Backup",
    description: "Full standby generator support ensuring uninterrupted electricity and air conditioning through load shedding.",
    iconName: "Zap"
  },
  {
    id: "security",
    name: "High-Alert Security",
    description: "Gated entry, 24/7 armed guard security, and complete CCTV surveillance for your peace of mind.",
    iconName: "ShieldCheck"
  },
  {
    id: "wifi",
    name: "Super-Fast Fiber Wi-Fi",
    description: "High-speed optical fiber internet connection covering all rooms and common areas.",
    iconName: "Wifi"
  },
  {
    id: "breakfast",
    name: "Complimentary Breakfast",
    description: "Freshly prepared morning meals, featuring local favorites (Halwa Puri, Parathas) and continental options.",
    iconName: "Coffee"
  },
  {
    id: "roomservice",
    name: "24/7 Room Service",
    description: "Our hospitable staff is always available to assist you with dining, extra bedding, or cleaning requests.",
    iconName: "Clock"
  },
  {
    id: "parking",
    name: "Secure Inside Parking",
    description: "Dedicated safe indoor parking spaces for your personal or rental vehicles.",
    iconName: "Car"
  },
  {
    id: "laundry",
    name: "Laundry & Ironing",
    description: "Professional, rapid-turnaround laundry and pressing services to keep you looking sharp.",
    iconName: "Shirt"
  },
  {
    id: "geyser",
    name: "Hot & Cold Water",
    description: "Round-the-clock water supply with instantaneous electric and gas geysers for hot baths.",
    iconName: "Droplet"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "rev-1",
    name: "Zainab Malik",
    location: "Lahore, Pakistan",
    rating: 5,
    comment: "Excellent experience staying here. The rooms were spotless, the air conditioning worked perfectly despite Karachi's heat, and the standby generator is a lifesaver! Highly recommended for families.",
    date: "June 12, 2026"
  },
  {
    id: "rev-2",
    name: "Kamran Siddiqui",
    location: "Corporate Traveler, Islamabad",
    rating: 5,
    comment: "I always choose Galaxy Inn Guest House for my business trips to Karachi. The Gulshan-e-Jamal location is extremely central, right near the airport and major hospitals on University Road. Internet is very fast, and the staff is incredibly professional. 10/10.",
    date: "May 28, 2026"
  },
  {
    id: "rev-3",
    name: "Dr. Tariq Ahmed",
    location: "United Kingdom",
    rating: 5,
    comment: "Excellent value for money. Very safe neighborhood, clean bathrooms, and standard level hospitality. The complementary Halwa Puri breakfast was delightful!",
    date: "April 15, 2026"
  }
];

export const ATTRACTIONS_DATA: Attraction[] = [
  {
    name: "Jinnah International Airport",
    category: "Transit Hub",
    distance: "10 mins drive",
    description: "Incredibly fast and direct access via Airport Road."
  },
  {
    name: "Aga Khan & Liaquat National Hospitals",
    category: "Healthcare Hub",
    distance: "8 mins drive",
    description: "World-class hospitals located conveniently close on Stadium / University Road."
  },
  {
    name: "University of Karachi / NED University",
    category: "Education Center",
    distance: "10 mins drive",
    description: "Karachi's main universities are situated just minutes away on main University Road."
  },
  {
    name: "Mazar-e-Quaid (Jinnah Mausoleum)",
    category: "Historical Landmark",
    distance: "15 mins drive",
    description: "The iconic resting place of Pakistan's founder, reachable straight down University Road."
  },
  {
    name: "Millennium Mall & LuckyOne Mall",
    category: "Shopping & Food",
    distance: "12 mins drive",
    description: "Major shopping malls, brand outlets, and restaurants are extremely close by."
  }
];
