import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, MapPin, Clock, Star, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#07090F] border-t border-slate-900 pt-16 pb-8 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Toss <span className="text-primary font-bold">`N</span> Turn
              </h2>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Secunderabad's premier late-night culinary destination. Serving freshly prepared burgers, biryanis, kebabs, and wraps from sunset to sunrise. Satisfy your midnight cravings with quality ingredients.
            </p>
            {/* Rating Display */}
            <div className="flex items-center gap-4 bg-slate-950 p-4 rounded-xl border border-slate-900 max-w-xs">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Star className="w-6 h-6 text-primary fill-primary" />
              </div>
              <div>
                <p className="text-white font-bold text-base">4.7 ★ Rating</p>
                <p className="text-xs text-slate-500">Over 500+ happy night owls</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-primary transition duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-primary transition duration-200">
                  Interactive Menu
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition duration-200">
                  Contact & Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">
                  Krishna Nilayam, Plot No. 66, Kapra Rd, Nethaji Nagar, Dr. A. S. Rao Nagar, Secunderabad, 500103
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span>5:00 PM – 3:00 AM (Everyday)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+917075797197" className="hover:text-primary transition">
                  +91 707 579 7197
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:hello@tossnturn.com" className="hover:text-primary transition">
                  hello@tossnturn.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Action Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-900 pt-8 mt-8 gap-4 text-xs text-slate-500">
          <p>© {currentYear} Toss 'N Turn. All Rights Reserved. Late Night Secunderabad.</p>
          <div className="flex items-center gap-6">
            <a
              href="tel:+917075797197"
              className="flex items-center gap-1.5 hover:text-white transition"
            >
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span>Call Us</span>
            </a>
            <a
              href="https://wa.me/917075797197"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/10" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
