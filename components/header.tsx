"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Phone, Menu as MenuIcon, X } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [restaurantOpen, setRestaurantOpen] = useState(false);

  // Monitor scroll for header background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine if open (5 PM to 3 AM IST)
  useEffect(() => {
    const checkOpenStatus = () => {
      try {
        const now = new Date();
        const options = { timeZone: "Asia/Kolkata", hour12: false, hour: "numeric" } as const;
        const formatter = new Intl.DateTimeFormat("en-US", options);
        const hour = parseInt(formatter.format(now), 10);
        
        // Open between 17:00 (5 PM) and 03:00 (3 AM)
        setRestaurantOpen(hour >= 17 || hour < 3);
      } catch (e) {
        // Fallback to local time if timezone check fails
        const hour = new Date().getHours();
        setRestaurantOpen(hour >= 17 || hour < 3);
      }
    };
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-glass-bg border-b border-glass-border backdrop-blur-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="relative flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${restaurantOpen ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${restaurantOpen ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
            </span>
            <div className="flex flex-col">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white transition duration-300 group-hover:text-primary">
                Toss <span className="text-primary glow-text">'N</span> Turn
              </h1>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">
                <Clock className="w-3 h-3 text-primary" />
                <span>5 PM - 3 AM</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${
                    isActive ? "text-primary" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-0 w-full h-0.5 bg-primary rounded-full glow-orange-sm animate-fade-in" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+917075797197"
              className="flex items-center gap-2 text-slate-300 hover:text-white text-sm font-medium transition"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>+91 707 579 7197</span>
            </a>
            <a
              href="https://wa.me/917075797197"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-semibold uppercase tracking-wider glow-orange-sm hover:bg-primary-hover transition-all duration-300 active:scale-95"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] z-40 bg-black/90 backdrop-blur-lg animate-fade-in flex flex-col justify-between py-12 px-6 border-t border-slate-800">
          <nav className="flex flex-col gap-6 items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-xl font-bold uppercase tracking-wider transition ${
                    isActive ? "text-primary glow-text" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-6 items-center w-full">
            <a
              href="tel:+917075797197"
              className="flex items-center gap-3 text-slate-300 hover:text-white text-lg font-medium transition"
            >
              <Phone className="w-5 h-5 text-primary" />
              <span>+91 707 579 7197</span>
            </a>
            <a
              href="https://wa.me/917075797197"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-4 rounded-full bg-primary text-white text-sm font-semibold uppercase tracking-widest glow-orange hover:bg-primary-hover transition-all duration-300"
            >
              Order on WhatsApp
            </a>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className={`h-2.5 w-2.5 rounded-full ${restaurantOpen ? 'bg-emerald-500' : 'bg-red-500'}`} />
              <span>{restaurantOpen ? "We are open for late-night cravings!" : "Opening today at 5:00 PM"}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
