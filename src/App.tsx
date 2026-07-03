import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Zap,
  Shield,
  Wifi,
  Coffee,
  Clock,
  Car,
  Shirt,
  Droplets,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Users,
  Check,
  Star,
  X,
  Menu,
  MessageSquare,
  Home,
  Bed,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Info,
  CalendarDays,
  CheckCircle2,
  Map,
  Send,
  Heart,
  Smile,
  Building,
  Plus
} from "lucide-react";

import {
  ROOMS_DATA,
  AMENITIES_DATA,
  TESTIMONIALS_DATA,
  ATTRACTIONS_DATA,
  GUEST_HOUSE_INFO,
  Room,
  Testimonial
} from "./data";

function AnimatedCounter({ value, duration = 1500, suffix = "" }: { value: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [value, duration]);

  return <span>{count}{suffix}</span>;
}

export default function App() {
  // Navigation & UI States
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all"); // For Rooms or Gallery filters

  // Live reviews state (initialized from static data)
  const [reviews, setReviews] = useState<Testimonial[]>(TESTIMONIALS_DATA);
  const [newReview, setNewReview] = useState({
    name: "",
    location: "Karachi, Pakistan",
    comment: "",
    rating: 5,
  });
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Testimonials Carousel State
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState(0);

  // Auto-swipe for reviews
  useEffect(() => {
    if (reviews.length <= 1) return;
    const interval = setInterval(() => {
      setSwipeDirection(1);
      setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 6000); // 6 seconds per review
    return () => clearInterval(interval);
  }, [reviews.length]);

  const [logoError, setLogoError] = useState(false);
  const logoUrl = "https://lh3.googleusercontent.com/d/17jIHWUIxTIcxowvdwSaZcP3RC-m-_kEy";
  const [isLogoExpanded, setIsLogoExpanded] = useState(false);

  // Promo Popup State
  const [showPromoPopup, setShowPromoPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPromoPopup(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Modal States
  const [selectedRoomModal, setSelectedRoomModal] = useState<Room | null>(null);

  // Handle Quick Book Click
  const handleQuickBook = (roomId: string) => {
    const room = ROOMS_DATA.find((r) => r.id === roomId) || ROOMS_DATA[0];
    const msg = `Assalam o Alaikum, I would like to inquire about booking the *${room.name}* (PKR ${room.price.toLocaleString()}/night) at Galaxy Inn Guest House. Please let me know the availability.`;
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${GUEST_HOUSE_INFO.whatsappNumber}&text=${encodeURIComponent(msg)}`;
    window.open(whatsappUrl, "_blank");
  };

  // Gallery Categories
  const galleryItems = [
    { id: "g1", category: "rooms", url: "https://lh3.googleusercontent.com/d/1FXdp54dONfjcDzIOFdF6cZCIC_j7OqSJ", alt: "Deluxe Double Suite Bedroom View" },
    { id: "g2", category: "lobby", url: "https://i.ibb.co/84057D80/Whats-App-Image-2026-07-02-at-4-06-02-PM.jpg", alt: "Main Lobby & Welcoming Reception Desk" },
    { id: "g3", category: "rooms", url: "https://i.ibb.co/jZ5Jg94P/Whats-App-Image-2026-07-02-at-4-09-47-PM.jpg", alt: "Standard Single Suite Room Layout" },
    { id: "g4", category: "lobby", url: "https://i.ibb.co/6c9G6zkp/image.png", alt: "Main Lounge Interior View" },
    { id: "g5", category: "lobby", url: "https://i.ibb.co/XGSV4C9/image.png", alt: "Reception and Living Space" },
    { id: "g6", category: "rooms", url: "https://i.ibb.co/tTzwJwgT/image.png", alt: "Premium Room Setting" },
  ];

  const [activeGalleryFilter, setActiveGalleryFilter] = useState("all");
  const [viewGalleryImage, setViewGalleryImage] = useState<string | null>(null);

  // FAQ State (active index)
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Format Price helper
  const formatPrice = (pkrAmount: number) => {
    return `PKR ${pkrAmount.toLocaleString()}`;
  };

  // Submit Review Form
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) {
      return;
    }

    const newlyCreated: Testimonial = {
      id: `rev-custom-${Date.now()}`,
      name: newReview.name,
      location: newReview.location || "Karachi, Pakistan",
      rating: newReview.rating,
      comment: newReview.comment,
      date: "Just Now",
    };

    setReviews([newlyCreated, ...reviews]);
    setNewReview({
      name: "",
      location: "Karachi, Pakistan",
      comment: "",
      rating: 5,
    });
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  // Filtered gallery photos
  const filteredGallery = useMemo(() => {
    if (activeGalleryFilter === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === activeGalleryFilter);
  }, [activeGalleryFilter]);

  const FAQS = [
    {
      q: "How does Arslan Guest House handle Karachi's electricity load shedding?",
      a: "We have a robust 24/7 power backup system with a heavy-duty industrial standby generator. This ensures that air conditioners, lighting, geysers, and Wi-Fi networks continue to function immediately with zero disruption during electricity cuts."
    },
    {
      q: "Is breakfast included in the room rates?",
      a: "Yes! Our Deluxe Double Room and Executive Royal Suite packages include a fresh, complementary warm breakfast. You can choose from local Karachi specialties (Halwa Puri, Spicy Chana with Omelette Paratha) or standard Continental breakfast."
    },
    {
      q: "Is the guest house safe and secure for international and family travelers?",
      a: "Absolutely. Safety is our number one priority. Arslan Guest House is fully secured with highly trained armed security personnel 24 hours a day, a gated access system, double-secured doors, and high-resolution CCTV cameras monitoring the boundaries and lobbies continuously."
    },
    {
      q: "Can I request early check-in or late check-out?",
      a: "Standard check-in and check-out times apply. Early check-in or late check-out requests are subject to room availability and may incur a nominal fee. Please contact us via WhatsApp to request details."
    },
    {
      q: "What is your policy regarding family visitors?",
      a: "We maintain a peaceful, respectful environment. Families and legally married couples are warmly welcome. Original CNICs or Passports are mandatory for all guests at check-in as per local government laws."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-800 font-sans antialiased selection:bg-amber-500/20 selection:text-amber-800">
      
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                setIsLogoExpanded(true);
              }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              {!logoError ? (
                <img
                  src={logoUrl}
                  alt={GUEST_HOUSE_INFO.name}
                  className="w-12 h-12 rounded-full object-cover border border-amber-200 shadow-xs transition-transform duration-300 group-hover:scale-105 cursor-zoom-in"
                  onError={() => setLogoError(true)}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-neutral-950 font-bold border border-amber-400 transition-transform duration-300 group-hover:scale-105">
                  <Building className="w-5 h-5" />
                </div>
              )}
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-serif font-bold text-lg tracking-wide text-neutral-900 group-hover:text-amber-600 transition-colors">{GUEST_HOUSE_INFO.name}</span>
                  <span className="inline-block px-1.5 py-0.5 rounded-sm text-[9px] font-bold font-mono bg-amber-100 text-amber-800 border border-amber-200 tracking-wider">KHI</span>
                </div>
                <p className="text-[9px] uppercase tracking-widest text-neutral-500 font-bold font-mono">Premium Guest House</p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:text-amber-600 transition-colors">About</a>
              <a href="#rooms" className="text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:text-amber-600 transition-colors">Our Rooms</a>
              <a href="#amenities" className="text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:text-amber-600 transition-colors">Amenities</a>
              <a href="#reviews" className="text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:text-amber-600 transition-colors">Reviews</a>
              <a href="#faqs" className="text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:text-amber-600 transition-colors">FAQs</a>
            </nav>

            {/* CTA and Actions */}
            <div className="hidden md:flex items-center gap-5">
              <a
                href={`https://api.whatsapp.com/send?phone=${GUEST_HOUSE_INFO.whatsappNumber}&text=Assalam%20o%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability%20at%20Arslan%20Guest%20House.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-md text-xs font-mono font-bold uppercase tracking-widest transition-all duration-200 flex items-center gap-2 border border-amber-500 shadow-sm"
              >
                <CalendarDays className="w-4 h-4" />
                Book via WhatsApp
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center gap-3 md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                id="mobile-menu-btn"
                className="text-neutral-600 hover:text-neutral-900 p-2 focus:outline-hidden"
                aria-label="Toggle Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-neutral-200 bg-white overflow-hidden"
            >
              <div className="px-4 py-6 space-y-3">
                <a
                  href="#about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:bg-neutral-50 rounded-md hover:text-amber-600"
                >
                  About Us
                </a>
                <a
                  href="#rooms"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:bg-neutral-50 rounded-md hover:text-amber-600"
                >
                  Our Rooms
                </a>
                <a
                  href="#amenities"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:bg-neutral-50 rounded-md hover:text-amber-600"
                >
                  Amenities
                </a>
                <a
                  href="#reviews"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:bg-neutral-50 rounded-md hover:text-amber-600"
                >
                  Guest Reviews
                </a>
                <a
                  href="#faqs"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs uppercase tracking-widest font-mono font-medium text-neutral-600 hover:bg-neutral-50 rounded-md hover:text-amber-600"
                >
                  FAQs
                </a>
                <div className="pt-4 border-t border-neutral-200">
                  <a
                    href={`https://api.whatsapp.com/send?phone=${GUEST_HOUSE_INFO.whatsappNumber}&text=Assalam%20o%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability%20at%20Arslan%20Guest%20House.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-center w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-md text-xs font-mono uppercase tracking-widest"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center bg-neutral-950 overflow-hidden">
        {/* Background Image with Light-Opacity Black Gradient Overlay */}
        <div className="absolute inset-0">
          <img
            src="/src/assets/images/galaxy_inn_hero_1782900372401.jpg"
            alt="Arslan Guest House Bedroom"
            className="w-full h-full object-cover object-center opacity-45 scale-100 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent pointer-events-none" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10 w-full">
          <div className="max-w-2xl space-y-8">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-mono uppercase tracking-widest"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Gulshan-e-Jamal Near Airport, Karachi
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white font-normal leading-tight tracking-tight"
            >
              Where Luxury & Comfort Meet In <span className="text-amber-400 font-serif italic underline decoration-amber-400/25">Karachi</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base text-neutral-200 font-light max-w-lg leading-relaxed font-sans"
            >
              Premium accommodations offering super-fast optical Wi-Fi, full standby generator backup, top-tier armed security, and traditional Pakistani hospitality.
            </motion.p>

            {/* Quick Benefits row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 pb-6 border-b border-white/10"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-sm bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Zap className="w-3.5 h-3.5" />
                </div>
                <div className="text-[11px] text-neutral-300 font-mono uppercase tracking-wider">Standby Gen</div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-sm bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Shield className="w-3.5 h-3.5" />
                </div>
                <div className="text-[11px] text-neutral-300 font-mono uppercase tracking-wider">Secure Parking</div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-sm bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Wifi className="w-3.5 h-3.5" />
                </div>
                <div className="text-[11px] text-neutral-300 font-mono uppercase tracking-wider">Fiber Wi-Fi</div>
              </div>
            </motion.div>

            {/* CTA Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#rooms"
                className="bg-amber-500 hover:bg-amber-600 text-white font-mono uppercase text-xs tracking-widest font-bold px-8 py-4 rounded-md text-center transition-all duration-300 shadow-md"
              >
                Explore Luxury Rooms
              </a>
              <a
                href={`https://api.whatsapp.com/send?phone=${GUEST_HOUSE_INFO.whatsappNumber}&text=Assalam%20o%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability%20at%20Galaxy%20Inn%20Guest%20House.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-amber-500/50 font-mono uppercase text-xs tracking-widest font-semibold px-8 py-4 rounded-md text-center transition-all duration-300"
              >
                Inquire Rates
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* QUICK STATUS TICKER / BANNER */}
      <div className="bg-neutral-100 text-neutral-700 py-3.5 border-b border-neutral-200 overflow-hidden font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
              <span className="text-amber-700 font-bold uppercase tracking-widest">Live Status:</span>
              <p className="text-neutral-700">Accepting reservations. Secure gated compound & backup diesel grid active.</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-amber-700 hover:text-amber-600 transition-colors">
              <a
                href={`https://api.whatsapp.com/send?phone=${GUEST_HOUSE_INFO.whatsappNumber}&text=Assalam%20o%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability%20at%20Galaxy%20Inn%20Guest%20House.`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Check Availability &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* STATS COUNTING BANNER */}
      <section className="bg-neutral-900 border-b border-neutral-800 text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-to-r from-amber-500/5 to-transparent opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            
            {/* Stat 1 */}
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-serif font-bold text-amber-500 flex items-center justify-center">
                <AnimatedCounter value={200} suffix="+" />
              </div>
              <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-neutral-400">Happy Families & Guests</p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-serif font-bold text-amber-500 flex items-center justify-center">
                <AnimatedCounter value={100} suffix="%" />
              </div>
              <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-neutral-400">Power Backup Guarantee</p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-serif font-bold text-amber-500 flex items-center justify-center font-serif">
                <span>4.9</span><span className="text-xl sm:text-2xl text-amber-500">★</span>
              </div>
              <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-neutral-400">Guest Rating (140+ Stays)</p>
            </div>

            {/* Stat 4 */}
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-serif font-bold text-amber-500 flex items-center justify-center">
                <AnimatedCounter value={24} suffix="/7" />
              </div>
              <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-neutral-400">CCTV & Gated Security</p>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Pictures Grid */}
            <div className="relative">
              {/* Main lobby frame */}
              <div className="rounded-lg overflow-hidden shadow-xs border border-neutral-200 aspect-4/3 max-w-[90%]">
                <img
                  src="https://i.ibb.co/6c9G6zkp/image.png"
                  alt="Galaxy Inn Guest House Lobby Reception Desk"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Smaller floating room frame */}
              <div className="absolute -bottom-10 -right-4 md:right-4 w-[60%] rounded-lg overflow-hidden shadow-md border border-neutral-200 aspect-4/3 hidden sm:block bg-white p-1">
                <img
                  src="https://i.ibb.co/jZ5Jg94P/Whats-App-Image-2026-07-02-at-4-09-47-PM.jpg"
                  alt="Cozy suite bathroom or bedroom details"
                  className="w-full h-full object-cover rounded-sm"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Decorative block */}
              <div className="absolute -top-6 -left-6 w-32 h-32 border border-amber-500/20 rounded-lg -z-1" />
            </div>

            {/* About Text Content */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-amber-600 uppercase tracking-widest text-[11px] font-bold font-mono border-b border-amber-500/20 pb-1 inline-block">Premium Hospitality</span>
                <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 font-normal leading-tight">
                  Welcome to <br />{GUEST_HOUSE_INFO.name}
                </h2>
              </div>

              <p className="text-neutral-600 leading-relaxed text-sm font-light">
                {GUEST_HOUSE_INFO.aboutShort}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-5 bg-neutral-50/50 border border-amber-500/30 rounded-xl hover:border-amber-500 hover:bg-amber-50/5 hover:shadow-xs transition-all duration-300 space-y-2 text-left">
                  <div className="flex items-center gap-2 text-neutral-900">
                    <Check className="w-4 h-4 text-amber-600 stroke-[3]" />
                    <span className="font-serif font-bold text-neutral-800 text-sm">Secure Parking</span>
                  </div>
                  <p className="text-xs text-neutral-500 font-light leading-relaxed">Enjoy peace of mind with dedicated, gated, and secure parking inside our premises for all guests' vehicles.</p>
                </div>

                <div className="p-5 bg-neutral-50/50 border border-amber-500/30 rounded-xl hover:border-amber-500 hover:bg-amber-50/5 hover:shadow-xs transition-all duration-300 space-y-2 text-left">
                  <div className="flex items-center gap-2 text-neutral-900">
                    <Check className="w-4 h-4 text-amber-600 stroke-[3]" />
                    <span className="font-serif font-bold text-neutral-800 text-sm">Family Atmosphere</span>
                  </div>
                  <p className="text-xs text-neutral-500 font-light leading-relaxed">We offer highly clean, peaceful, secure, and respectful environments perfectly suited for families and business delegates.</p>
                </div>

                <div className="p-5 bg-neutral-50/50 border border-amber-500/30 rounded-xl hover:border-amber-500 hover:bg-amber-50/5 hover:shadow-xs transition-all duration-300 space-y-2 text-left">
                  <div className="flex items-center gap-2 text-neutral-900">
                    <Check className="w-4 h-4 text-amber-600 stroke-[3]" />
                    <span className="font-serif font-bold text-neutral-800 text-sm">Constant Power</span>
                  </div>
                  <p className="text-xs text-neutral-500 font-light leading-relaxed">Say goodbye to Karachi power cuts. Our custom high-capacity backup generator ensures uninterrupted cooling and lights.</p>
                </div>

                <div className="p-5 bg-neutral-50/50 border border-amber-500/30 rounded-xl hover:border-amber-500 hover:bg-amber-50/5 hover:shadow-xs transition-all duration-300 space-y-2 text-left">
                  <div className="flex items-center gap-2 text-neutral-900">
                    <Check className="w-4 h-4 text-amber-600 stroke-[3]" />
                    <span className="font-serif font-bold text-neutral-800 text-sm">Professional Staff</span>
                  </div>
                  <p className="text-xs text-neutral-500 font-light leading-relaxed">Our polite, responsive, and locally expert guest relations agents are on duty 24/7 to cater to your needs.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LUXURY ROOMS SECTION */}
      <section id="rooms" className="py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="text-amber-600 uppercase tracking-widest text-[11px] font-bold font-mono border-b border-amber-500/20 pb-1 inline-block">Comfort & Elegance</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 font-normal">Featured Suites & Rooms</h2>
              <p className="text-neutral-500 max-w-lg text-sm font-light leading-relaxed">Discover our hand-crafted selection of suites. Each room includes cooling, high-end bedding, pristine sanitation, and full entertainment systems.</p>
            </div>
            
            {/* Filter controls */}
            <div className="flex flex-wrap gap-2 bg-white p-1 rounded-md border border-neutral-200 shadow-xs self-start md:self-end">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest font-mono transition-all ${
                  activeTab === "all" ? "bg-amber-500 text-white shadow-xs" : "text-neutral-600 hover:text-amber-600"
                }`}
              >
                All Accommodations
              </button>
              <button
                onClick={() => setActiveTab("single")}
                className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest font-mono transition-all ${
                  activeTab === "single" ? "bg-amber-500 text-white shadow-xs" : "text-neutral-600 hover:text-amber-600"
                }`}
              >
                Solo / Single
              </button>
              <button
                onClick={() => setActiveTab("multi")}
                className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest font-mono transition-all ${
                  activeTab === "multi" ? "bg-amber-500 text-white shadow-xs" : "text-neutral-600 hover:text-amber-600"
                }`}
              >
                Double / Executive
              </button>
            </div>
          </div>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ROOMS_DATA.filter((room) => {
              if (activeTab === "single") return room.capacity === 1;
              if (activeTab === "multi") return room.capacity > 1;
              return true;
            }).map((room) => (
              <motion.div
                key={room.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg overflow-hidden shadow-xs border border-neutral-200 hover:border-amber-500/40 transition-all duration-300 flex flex-col group relative"
              >
                {/* Popular Badge */}
                {room.isPopular && (
                  <span className="absolute top-4 right-4 z-10 bg-amber-500 text-white font-bold uppercase tracking-widest text-[9px] px-2.5 py-1.5 rounded-sm border border-amber-400 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-white" /> Best Seller
                  </span>
                )}

                {/* Room Image Container */}
                <div className="relative aspect-3/2 overflow-hidden bg-neutral-100">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent opacity-70" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-serif font-normal text-lg">{room.name}</p>
                  </div>
                </div>

                {/* Room Details */}
                <div className="p-5 flex-1 flex flex-col justify-center">
                  {/* Pricing and CTAs */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider font-mono text-neutral-500">Rate / Night</span>
                      <span className="text-lg font-serif font-bold text-amber-700">{formatPrice(room.price)}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedRoomModal(room)}
                        className="bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-neutral-700 text-[10px] uppercase tracking-widest font-bold font-mono px-3.5 py-2.5 rounded-md transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleQuickBook(room.id)}
                        className="bg-amber-500 hover:bg-amber-600 text-white text-[10px] uppercase tracking-widest font-bold font-mono px-4 py-2.5 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        Book
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* PHOTO GALLERY SECTION */}
      <section className="py-24 bg-neutral-900 border-b border-neutral-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-amber-500 uppercase tracking-widest text-[11px] font-bold font-mono border-b border-amber-500/20 pb-1 inline-block">Visual Tour</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-white font-normal">Inside Galaxy Inn</h2>
            <p className="text-neutral-400 text-sm font-light leading-relaxed">Take a closer look at our premises. High-quality actual pictures showing our meticulously decorated rooms, clean sanitation, and serene reception.</p>
          </div>

          {/* Gallery Category Tabs */}
          <div className="flex justify-center gap-2 mb-10 flex-wrap">
            {["all", "rooms", "lobby", "amenities"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveGalleryFilter(filter)}
                className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest font-mono transition-all ${
                  activeGalleryFilter === filter
                    ? "bg-amber-500 text-neutral-950 shadow-xs"
                    : "bg-neutral-950 text-neutral-400 border border-neutral-800 hover:text-white"
                }`}
              >
                {filter === "all" ? "View All Photos" : filter}
              </button>
            ))}
          </div>

          {/* Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((photo) => (
              <motion.div
                key={photo.id}
                layout
                className="relative overflow-hidden rounded-lg border border-neutral-800 shadow-none cursor-zoom-in group aspect-4/3 bg-neutral-950"
                onClick={() => setViewGalleryImage(photo.url)}
              >
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-neutral-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-amber-500 px-3 py-1.5 rounded-sm text-[10px] font-bold font-mono uppercase tracking-widest text-neutral-950 border border-amber-400">
                    Expand Picture
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>


      {/* AMENITIES HIGHLIGHT GRID */}
      <section id="amenities" className="py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-3">
            <span className="text-amber-600 uppercase tracking-widest text-[11px] font-bold font-mono border-b border-amber-500/20 pb-1 inline-block">Premium Comfort</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 font-normal">Standard Features & Guest Amenities</h2>
            <p className="text-neutral-600 text-sm font-light leading-relaxed">We provide high-quality services customized to offer maximum peace of mind. Ideal for both corporate executives demanding constant connectivity, and families demanding privacy.</p>
          </div>

          {/* Amenities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {AMENITIES_DATA.map((amenity) => {
              // Dynamic Icon Resolver
              const iconMap: { [key: string]: React.ReactNode } = {
                Zap: <Zap className="w-5 h-5 text-amber-600" />,
                ShieldCheck: <Shield className="w-5 h-5 text-amber-600" />,
                Wifi: <Wifi className="w-5 h-5 text-amber-600" />,
                Coffee: <Coffee className="w-5 h-5 text-amber-600" />,
                Clock: <Clock className="w-5 h-5 text-amber-600" />,
                Car: <Car className="w-5 h-5 text-amber-600" />,
                Shirt: <Shirt className="w-5 h-5 text-amber-600" />,
                Droplet: <Droplets className="w-5 h-5 text-amber-600" />,
              };

              return (
                <div
                  key={amenity.id}
                  className="bg-neutral-50/40 border border-amber-500/30 p-6 rounded-lg transition-all duration-300 hover:border-amber-500 hover:bg-amber-50/5 hover:shadow-md group text-left"
                >
                  <div className="w-11 h-11 rounded-md bg-amber-100 border border-amber-200 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    {iconMap[amenity.iconName] || <Sparkles className="w-5 h-5 text-amber-600" />}
                  </div>
                  <h3 className="font-serif font-bold text-base text-neutral-900 mb-2">{amenity.name}</h3>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">{amenity.description}</p>
                </div>
              );
            })}
          </div>

          {/* Custom Generator Highlight Feature Box */}
          <div className="mt-16 bg-neutral-50 rounded-lg p-8 sm:p-12 relative overflow-hidden text-neutral-900 border border-neutral-200 text-left shadow-xs">
            <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-linear-to-l from-amber-500/5 to-transparent hidden lg:block" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-amber-600 font-mono text-[10px] font-bold uppercase tracking-widest block">Say Goodbye to Load-Shedding</span>
                <h3 className="text-2xl sm:text-3xl font-serif font-normal text-neutral-900">Uninterrupted Power Backup Promise</h3>
                <p className="text-neutral-600 text-sm font-light leading-relaxed">
                  Karachi's hot summers can be challenging. {GUEST_HOUSE_INFO.name} features an advanced heavy industrial diesel backup system connected directly to our entire building grid. In case of load-shedding, power switches over immediately, ensuring your split air conditioner, high-speed Wi-Fi network, and hot-water showers run seamlessly without a single minute of down-time.
                </p>
                <div className="pt-4 flex flex-wrap gap-3 items-center">
                  <span className="flex items-center gap-2 text-[10px] font-bold font-mono uppercase text-amber-700 bg-amber-100 px-3.5 py-1.5 rounded-xs border border-amber-200">
                    <Zap className="w-3.5 h-3.5 text-amber-600" /> Constant split air-conditioning
                  </span>
                  <span className="flex items-center gap-2 text-[10px] font-bold font-mono uppercase text-amber-700 bg-amber-100 px-3.5 py-1.5 rounded-xs border border-amber-200">
                    <Wifi className="w-3.5 h-3.5 text-amber-600" /> Always-on 100Mbps fiber internet
                  </span>
                </div>
              </div>

              {/* 2:2 (Square) Image */}
              <div className="lg:col-span-5 w-full aspect-square rounded-xl overflow-hidden border border-neutral-200 shadow-md bg-neutral-100 relative group">
                <img
                  src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600"
                  alt="Cozy well-lit suite with constant power backup"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-neutral-900/10 mix-blend-multiply" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* DYNAMIC TESTIMONIALS SECTION */}
      <section id="reviews" className="py-24 bg-neutral-950 border-b border-neutral-850">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Centered testimonial header */}
          <div className="text-center mb-12 space-y-3">
            <span className="text-amber-500 uppercase tracking-widest text-[11px] font-bold font-mono border-b border-amber-500/20 pb-1 inline-block">Guest Feedback</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-white font-normal">What Our Guests Say</h2>
            <p className="text-neutral-400 text-sm font-light max-w-xl mx-auto leading-relaxed">We take enormous pride in maintaining a 5-star standard. Here are honest reviews left by recent families, overseas Pakistanis, and corporate guests:</p>
          </div>

          {/* Swipeable Testimonials Carousel with Framer Motion and touch/drag controls */}
          <div className="relative overflow-hidden w-full pt-4 min-h-[260px]">
            <AnimatePresence mode="wait" initial={false} custom={swipeDirection}>
              {reviews.length > 0 && (
                <motion.div
                  key={currentReviewIndex}
                  custom={swipeDirection}
                  variants={{
                    enter: (dir: number) => ({
                      x: dir > 0 ? 120 : -120,
                      opacity: 0,
                    }),
                    center: {
                      x: 0,
                      opacity: 1,
                    },
                    exit: (dir: number) => ({
                      x: dir < 0 ? 120 : -120,
                      opacity: 0,
                    }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 350, damping: 35 },
                    opacity: { duration: 0.15 },
                  }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.8}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipeThreshold = 50;
                    if (offset.x < -swipeThreshold) {
                      setSwipeDirection(1);
                      setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
                    } else if (offset.x > swipeThreshold) {
                      setSwipeDirection(-1);
                      setCurrentReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
                    }
                  }}
                  className="p-8 sm:p-10 rounded-xl border border-neutral-800 bg-neutral-900 shadow-xl space-y-6 select-none cursor-grab active:cursor-grabbing text-left touch-pan-y"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="font-serif font-bold text-white text-lg">{reviews[currentReviewIndex].name}</h4>
                      <span className="text-xs font-mono uppercase tracking-wider text-neutral-500">
                        {reviews[currentReviewIndex].location} | {reviews[currentReviewIndex].date}
                      </span>
                    </div>
                    <div className="flex gap-0.5 text-amber-500 bg-amber-500/5 border border-amber-500/20 px-2.5 py-1 rounded-sm shrink-0">
                      {Array.from({ length: reviews[currentReviewIndex].rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-sm sm:text-base text-neutral-200 font-light leading-relaxed italic pr-4">
                    "{reviews[currentReviewIndex].comment}"
                  </p>
                  
                  {/* Swipe Visual Cue */}
                  <div className="text-[10px] font-mono text-neutral-500 flex items-center justify-between pt-2 border-t border-neutral-800/40">
                    <span>Standard verified stay</span>
                    <span className="animate-pulse">← Swipe or drag to view more →</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Slider Controls & Progress Dot Indicators */}
          <div className="flex items-center justify-between mt-6 bg-neutral-900/40 p-3 rounded-lg border border-neutral-800/60">
            <div className="flex gap-1.5">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSwipeDirection(idx > currentReviewIndex ? 1 : -1);
                    setCurrentReviewIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentReviewIndex === idx ? "w-6 bg-amber-500" : "w-1.5 bg-neutral-700 hover:bg-neutral-600"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setSwipeDirection(-1);
                  setCurrentReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
                }}
                className="p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-amber-500 hover:border-amber-500/30 transition-colors cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setSwipeDirection(1);
                  setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
                }}
                className="p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-amber-500 hover:border-amber-500/30 transition-colors cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ SECTION (ACCORDION) */}
      <section id="faqs" className="py-24 bg-neutral-950 border-b border-neutral-850 relative overflow-hidden">
        {/* Subtle decorative glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Low opacity background image */}
        <div className="absolute inset-0 bg-cover bg-center opacity-5 mix-blend-luminosity pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200")' }} />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center mb-16 space-y-3">
            <span className="text-amber-500 uppercase tracking-widest text-[11px] font-bold font-mono border-b border-amber-500/20 pb-1 inline-block">Have Questions?</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-white font-normal leading-tight">Frequently Asked Questions</h2>
            <p className="text-neutral-400 text-sm font-light max-w-lg mx-auto leading-relaxed">Got queries regarding check-in rules, guest safety, or load shedding backup? Find all answers below:</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;

              return (
                <div
                  key={idx}
                  className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? "border-amber-500 bg-neutral-900 shadow-xl shadow-amber-500/5" 
                      : "border-neutral-800/80 bg-neutral-900/40 hover:border-neutral-700 hover:bg-neutral-900"
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-start gap-4 text-left transition-colors focus:outline-hidden cursor-pointer"
                  >
                    <span className="font-mono text-xs font-bold text-amber-500/60 mt-1 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={`font-serif font-bold text-base flex-1 pr-4 transition-colors ${
                      isOpen ? "text-amber-400" : "text-white hover:text-amber-400"
                    }`}>
                      {faq.q}
                    </span>
                    <span className={`p-1.5 rounded-full border shrink-0 mt-0.5 transition-all duration-300 ${
                      isOpen 
                        ? "bg-amber-500 border-amber-400 text-neutral-950 rotate-45" 
                        : "bg-neutral-950 border-neutral-800 text-neutral-400"
                    }`}>
                      <Plus className="w-3.5 h-3.5 transition-transform" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pl-14 text-sm text-neutral-300 font-light leading-relaxed border-t border-neutral-800/60 bg-neutral-950/20 text-left">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-neutral-900 text-neutral-400 pt-20 pb-12 border-t border-neutral-800 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-neutral-800">
            
            {/* Column 1: Info and description */}
            <div className="space-y-5">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  setIsLogoExpanded(true);
                }}
                className="flex items-center gap-3 group text-left cursor-pointer focus:outline-hidden"
              >
                {!logoError ? (
                  <img
                    src={logoUrl}
                    alt={GUEST_HOUSE_INFO.name}
                    className="w-10 h-10 rounded-full object-cover border border-neutral-800 shadow-xs transition-transform duration-300 group-hover:scale-105 cursor-zoom-in"
                    onError={() => setLogoError(true)}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-neutral-950 flex items-center justify-center text-white font-bold border border-neutral-800 shadow-xs">
                    <Building className="w-5 h-5 text-amber-500" />
                  </div>
                )}
                <div>
                  <span className="font-serif font-bold text-xl text-white block group-hover:text-amber-500 transition-colors">{GUEST_HOUSE_INFO.name}</span>
                  <span className="text-[10px] uppercase tracking-widest text-neutral-500 block font-mono">Karachi</span>
                </div>
              </button>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Premium guest house lodging in Block C, Gulshan-e-Jamal, Near Jinnah International Airport. Secure, fully air-conditioned executive rooms and warm hospitality suited for international travelers and local corporate guests.
              </p>
              {/* Local operational timings display */}
              <div className="text-[9px] font-mono text-neutral-400 bg-neutral-950 border border-neutral-800 p-2.5 rounded shadow-xs">
                <span className="text-white font-bold">2026 Season Operational Hours:</span><br />
                Reception desk staffed 24 hours / 7 days.
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider border-b border-neutral-800 pb-2 font-mono text-[10px]">Quick Navigation</h4>
              <ul className="space-y-2.5 text-xs font-light text-neutral-400">
                <li><a href="#about" className="hover:text-amber-500 transition-colors">About Our Guesthouse</a></li>
                <li><a href="#rooms" className="hover:text-amber-500 transition-colors">Suites & Rates</a></li>
                <li><a href="#amenities" className="hover:text-amber-500 transition-colors">Facilities & Backup Generator</a></li>
                <li><a href="#reviews" className="hover:text-amber-500 transition-colors">Read Guest Reviews</a></li>
                <li><a href="#faqs" className="hover:text-amber-500 transition-colors">Frequently Asked Queries</a></li>
              </ul>
            </div>

            {/* Column 3: Contact details */}
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider border-b border-neutral-800 pb-2 font-mono text-[10px]">Contact Desk</h4>
              <ul className="space-y-3.5 text-xs font-light">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                  <span className="text-neutral-400 leading-relaxed">{GUEST_HOUSE_INFO.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageSquare className="w-4 h-4 text-green-500" />
                  <a
                    href={`https://api.whatsapp.com/send?phone=${GUEST_HOUSE_INFO.whatsappNumber}`}
                    className="text-green-500 font-bold hover:underline"
                  >
                    {GUEST_HOUSE_INFO.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-neutral-500" />
                  <span className="text-neutral-400">{GUEST_HOUSE_INFO.email}</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider border-b border-neutral-800 pb-2 font-mono text-[10px]">Stay Updated</h4>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">Subscribe to get seasonal discount codes, traditional food event notifications, or booking announcements at {GUEST_HOUSE_INFO.name}.</p>
              
              <div className="flex border border-neutral-800 rounded-md overflow-hidden bg-neutral-950">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="bg-transparent px-3 py-2 text-xs focus:outline-hidden w-full text-white"
                />
                <button
                  onClick={() => alert("Thank you for subscribing to our newsletter!")}
                  className="bg-amber-500 text-neutral-950 font-mono text-[9px] uppercase tracking-widest font-bold px-4 hover:bg-amber-600 transition-colors cursor-pointer"
                >
                  Join
                </button>
              </div>
            </div>

          </div>

          {/* Subfooter */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
            <p>&copy; {new Date().getFullYear()} {GUEST_HOUSE_INFO.name}, Karachi. All Rights Reserved.</p>
            <div className="flex gap-4">
              <span>Security Audited</span>
              <span>•</span>
              <span>24/7 Standby Diesel Grid Active</span>
            </div>
          </div>

        </div>
      </footer>

      {/* FLOATING WHATSAPP CHAT BUTTON WIDGET */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
        {/* Pulse Custom Image Button */}
        <a
          href={`https://api.whatsapp.com/send?phone=${GUEST_HOUSE_INFO.whatsappNumber}&text=Assalam%20o%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability%20at%20Galaxy%20Inn%20Guest%20House`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 rounded-full overflow-hidden shadow-2xl flex items-center justify-center pointer-events-auto transition-all duration-300 hover:scale-110 active:scale-95 relative group border border-amber-500 bg-white"
          title="Direct WhatsApp Reservation Inquiry"
        >
          <span className="absolute inset-0 rounded-full bg-amber-500/20 animate-ping -z-1" />
          <img
            src="https://lh3.googleusercontent.com/d/1RiA3oyIRnCHQ1x1HH0mKr5on2-qCOFwd"
            alt="Contact Desk"
            className="w-full h-full object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
          <span className="absolute right-20 bg-neutral-900 text-white font-mono font-bold tracking-wider uppercase text-[9px] px-3 py-1.5 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md border border-neutral-800">
            Book via WhatsApp
          </span>
        </a>
      </div>

      {/* LOGO EXPAND LIGHTBOX MODAL */}
      <AnimatePresence>
        {isLogoExpanded && (
          <div 
            className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setIsLogoExpanded(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsLogoExpanded(false)}
                className="absolute -top-12 right-0 text-white hover:text-amber-500 transition-colors cursor-pointer text-xs font-mono uppercase tracking-widest flex items-center gap-1.5 bg-neutral-900/80 border border-neutral-800 px-3 py-1.5 rounded-md"
              >
                Close <X className="w-4 h-4" />
              </button>
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden aspect-square max-w-[95vw] md:max-w-[450px] flex items-center justify-center">
                <img
                  src={logoUrl}
                  alt="Galaxy Inn Guest House Logo"
                  className="w-full h-full object-contain rounded-xl select-none"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mt-4 text-xs font-mono text-neutral-400 uppercase tracking-widest">{GUEST_HOUSE_INFO.name} Verified Logo</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: ROOM DETAILED SPECS */}
      {selectedRoomModal && (
        <div className="fixed inset-0 z-50 bg-neutral-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-lg overflow-hidden max-w-2xl w-full border border-neutral-200 shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto"
          >
            {/* Image section */}
            <div className="md:w-1/2 relative bg-neutral-100 h-56 md:h-auto border-r border-neutral-200">
              <img
                src={selectedRoomModal.image}
                alt={selectedRoomModal.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-white/95 border border-amber-500/30 text-amber-700 font-mono text-[9px] px-2.5 py-1 rounded-xs font-bold uppercase tracking-widest shadow-xs">
                {selectedRoomModal.size}
              </div>
            </div>

            {/* Info details */}
            <div className="md:w-1/2 p-6 flex flex-col justify-between space-y-6 text-left">
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-serif font-normal text-xl text-neutral-900">{selectedRoomModal.name}</h3>
                    <span className="text-[9px] uppercase font-mono tracking-widest text-neutral-500">{selectedRoomModal.bedType}</span>
                  </div>
                  <button
                    onClick={() => setSelectedRoomModal(null)}
                    className="p-1 rounded-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-neutral-500 hover:text-amber-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-neutral-600 font-light leading-relaxed">{selectedRoomModal.description}</p>

                <div className="space-y-2">
                  <p className="text-[9px] uppercase font-mono tracking-widest text-amber-600 font-bold">Suite Perks Included:</p>
                  <ul className="grid grid-cols-1 gap-1.5">
                    {selectedRoomModal.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-neutral-700 font-light">
                        <Check className="w-3.5 h-3.5 text-amber-600 stroke-[3]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
                <div>
                  <span className="block text-[9px] uppercase tracking-wider font-mono text-neutral-500">Nightly Price</span>
                  <span className="text-lg font-serif font-bold text-amber-700">{formatPrice(selectedRoomModal.price)}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      handleQuickBook(selectedRoomModal.id);
                      setSelectedRoomModal(null);
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-white font-mono uppercase tracking-widest text-[10px] font-bold px-4 py-2.5 rounded-md transition-colors cursor-pointer shadow-sm"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* MODAL: GALLERY EXPANDED IMAGE VIEW */}
      {viewGalleryImage && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setViewGalleryImage(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center">
            <button
              onClick={() => setViewGalleryImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-amber-400 p-2 text-xs font-mono font-bold flex items-center gap-1 focus:outline-hidden"
            >
              <X className="w-5 h-5" /> Close Picture
            </button>
            <img
              src={viewGalleryImage}
              alt="Expanded view Galaxy Inn Gallery"
              className="rounded-md max-w-full max-h-[80vh] object-contain shadow-2xl border border-neutral-800"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

      {/* MODAL: AUTOMATIC PROMOTION POPUP */}
      {showPromoPopup && (
        <div className="fixed inset-0 z-50 bg-neutral-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative bg-white p-2.5 rounded-2xl border-4 border-white shadow-2xl max-w-[340px] w-full flex flex-col items-center"
          >
            {/* Close Cross Button at top right corner of the popup */}
            <button
              onClick={() => setShowPromoPopup(false)}
              className="absolute -top-3 -right-3 z-20 bg-neutral-900 hover:bg-neutral-950 text-white rounded-full p-2 transition-colors cursor-pointer border border-white shadow-md"
              aria-label="Close promotion window"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            {/* Popup Image with White Rounded Border styling */}
            <div className="w-full h-[420px] rounded-xl overflow-hidden relative shadow-inner bg-neutral-100">
              <img
                src="https://scontent.fkhi2-2.fna.fbcdn.net/v/t39.30808-6/709845830_1603496511780028_4883702222743708293_n.jpg?stp=dst-jpg_tt6&cstp=mx1086x1448&ctp=s1086x1448&_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=jPoguzntSH0Q7kNvwEGM0k4&_nc_oc=AdqWyTGDP2CSHT_SNP5Q5VP4H1IrNlZrdA4Y-xIEiOhzvrcmKYpMq_WR0T0iYlxFNO_uoluWjh_-6zFYLSuBnhDw&_nc_zt=23&_nc_ht=scontent.fkhi2-2.fna&_nc_gid=VYskbyE0H-pyI6WqMJXUqg&_nc_ss=7b2a8&oh=00_AQAfgHuMLtEKpSuleXrKWkVydS-jAOLy_i1zKKyDg-81FA&oe=6A4AB884"
                alt="Galaxy Inn Guest House Promo Offer"
                className="w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Book Now Button Bar */}
            <div className="w-full pt-3 pb-0.5 px-0.5">
              <button
                onClick={() => {
                  setShowPromoPopup(false);
                  const promoMsg = `Assalam o Alaikum, I am interested in booking a room at Galaxy Inn Guest House based on the promotional deal. Please let me know room availability!`;
                  const whatsappUrl = `https://api.whatsapp.com/send?phone=${GUEST_HOUSE_INFO.whatsappNumber}&text=${encodeURIComponent(promoMsg)}`;
                  window.open(whatsappUrl, "_blank");
                }}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white font-mono uppercase tracking-widest text-[11px] font-bold py-3 rounded-xl transition-all hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
              >
                <CalendarDays className="w-4 h-4 shrink-0" />
                Book Now
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
