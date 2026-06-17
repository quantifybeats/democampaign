"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Phone, Star, MessageCircle, ArrowRight, ShieldCheck, MapPin, Sparkles } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MenuCard, { MenuItem } from "@/components/menu-card";
import menuData from "@/data/menu.json";

export default function Home() {
  const [restaurantOpen, setRestaurantOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Set hydration state and check time
  useEffect(() => {
    setHydrated(true);
    const checkOpenStatus = () => {
      try {
        const now = new Date();
        const options = { timeZone: "Asia/Kolkata", hour12: false, hour: "numeric" } as const;
        const formatter = new Intl.DateTimeFormat("en-US", options);
        const hour = parseInt(formatter.format(now), 10);
        setRestaurantOpen(hour >= 17 || hour < 3);
      } catch (e) {
        const hour = new Date().getHours();
        setRestaurantOpen(hour >= 17 || hour < 3);
      }
    };
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  // Take first 3 menu items as featured specialties
  const featuredItems = (menuData as MenuItem[]).filter((item) =>
    ["app-1", "main-1", "dessert-1"].includes(item.id)
  );

  return (
    <>
      <Header />

      <main className="flex-1 bg-[#090B11]">
        {/* HERO SECTION */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/hero_bg.webp"
              alt="Toss N Turn late night dining ambiance"
              fill
              priority
              className="object-cover opacity-35"
            />
            {/* Linear and Radial Gradients to overlay the image for dark mode text visibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#090B11] via-[#090B11]/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B11] via-transparent to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl space-y-8">
              {/* Dynamic Late-Night Open Status */}
              {hydrated && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 border border-slate-800 text-xs font-semibold tracking-wide backdrop-blur-sm">
                  <span className={`relative flex h-2 w-2`}>
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${restaurantOpen ? "bg-emerald-400" : "bg-red-400"}`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${restaurantOpen ? "bg-emerald-500" : "bg-red-500"}`}></span>
                  </span>
                  <span className="text-slate-300 uppercase tracking-widest text-[10px]">
                    {restaurantOpen ? "Now Open! (5 PM - 3 AM)" : "Opening at 5:00 PM"}
                  </span>
                </div>
              )}

              {/* Title & Taglines */}
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight tracking-tight">
                  Midnight Cravings, <br />
                  <span className="text-primary glow-text">Freshly Delivered.</span>
                </h1>
                <p className="text-slate-300 text-lg sm:text-xl max-w-xl font-normal leading-relaxed">
                  Secunderabad's favorite late-night destination serving sizzling tandoori grills, rich Hyderabadi biryanis, crispy rolls, and sweet delights from <span className="text-white font-semibold">5 PM to 3 AM</span>.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="https://wa.me/917075797197"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm uppercase tracking-widest transition-all duration-300 glow-orange active:scale-95"
                >
                  <MessageCircle className="w-5 h-5 fill-white/10" />
                  <span>Order on WhatsApp</span>
                </a>
                <Link
                  href="/menu"
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 font-bold text-sm uppercase tracking-widest transition-all duration-300"
                >
                  <span>View Full Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Rating Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-900 max-w-md">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-white font-bold text-sm">4.7★</span>
                  <span className="text-xs text-slate-500 font-medium">(Secunderabad Local Guide)</span>
                </div>
                <div className="h-4 w-px bg-slate-800 hidden sm:block" />
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <span>100% Fresh Ingredients</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES INFOBAR */}
        <section className="bg-slate-950 border-y border-slate-900/60 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-900/30 hover:border-slate-900/80 transition duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">Late Night Service</h4>
                  <p className="text-slate-400 text-xs mt-1">Open 5:00 PM to 3:00 AM, perfect for night owls.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-900/30 hover:border-slate-900/80 transition duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">Premium Taste</h4>
                  <p className="text-slate-400 text-xs mt-1">Recipes crafted with rich spices & local ingredients.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-900/30 hover:border-slate-900/80 transition duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">Secunderabad Center</h4>
                  <p className="text-slate-400 text-xs mt-1">Convenient pickup or fast deliveries near Kapra Rd.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SIGNATURE SPECIALTIES SECTION */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs text-primary font-bold uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">
              Chef's Special Recommendation
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Midnight Specialties
            </h2>
            <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
              Explore our highest rated signature dishes that Secunderabad keeps coming back for, even at 2 AM.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-primary hover:text-white font-bold text-xs uppercase tracking-widest transition duration-300"
            >
              <span>Explore Interactive Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* REVIEWS & STATS SECTION */}
        <section className="py-20 bg-slate-950/60 border-t border-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="space-y-6">
                <span className="text-[10px] text-primary font-bold uppercase tracking-widest">
                  Customer Stories
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  What Secunderabad Says About Us
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  We take pride in preparing fresh food in the late hours of the night. Check out reviews from food lovers in Secunderabad!
                </p>
                <div className="flex gap-4">
                  <div className="text-center p-4 rounded-xl bg-slate-900/60 border border-slate-800 w-1/2">
                    <p className="text-3xl font-extrabold text-white">4.7★</p>
                    <p className="text-[10px] text-slate-500 uppercase font-semibold mt-1">Google Rating</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-slate-900/60 border border-slate-800 w-1/2">
                    <p className="text-3xl font-extrabold text-white">100%</p>
                    <p className="text-[10px] text-slate-500 uppercase font-semibold mt-1">Freshly Cooked</p>
                  </div>
                </div>
              </div>

              {/* Testimonial Cards */}
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[#121520] p-6 rounded-2xl border border-slate-800 space-y-4 hover:border-slate-700 transition">
                  <div className="flex text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    "Toss 'N Turn has saved my late-night study sessions so many times! The Chicken Biryani is aromatic and incredibly fresh even at 2 AM. Prompt service on WhatsApp."
                  </p>
                  <div>
                    <h5 className="text-white text-xs font-bold">Harsha Vardhan</h5>
                    <p className="text-slate-500 text-[10px]">Secunderabad Local Guide</p>
                  </div>
                </div>

                <div className="bg-[#121520] p-6 rounded-2xl border border-slate-800 space-y-4 hover:border-slate-700 transition">
                  <div className="flex text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    "Finding premium tandoori Paneer Tikka late at night was difficult until I found this place. Extremely rich marination, grilled to perfection, and served hot!"
                  </p>
                  <div>
                    <h5 className="text-white text-xs font-bold">Ananya Rao</h5>
                    <p className="text-slate-500 text-[10px]">Food Blogger</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LATE NIGHT CALL TO ACTION BANNER */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-r from-primary/80 to-[#EA580C] px-8 py-16 text-center shadow-2xl overflow-hidden glow-orange">
            {/* Background elements */}
            <div className="absolute inset-0 bg-black/10 z-0" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h3 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                Craving Hot Food Right Now?
              </h3>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
                No need to wait. Send us a quick WhatsApp text or call us directly to get your order prepared hot and fresh immediately!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <a
                  href="https://wa.me/917075797197"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-950 hover:bg-black text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition duration-300"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-500 text-emerald-500 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href="tel:+917075797197"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-slate-100 text-primary font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition duration-300"
                >
                  <Phone className="w-4 h-4 shrink-0 text-primary" />
                  <span>Call +91 707 579 7197</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
