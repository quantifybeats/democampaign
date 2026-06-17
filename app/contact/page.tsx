"use client";

import React, { useState } from "react";
import { Phone, MessageCircle, MapPin, Clock, Send, Copy, Check, Calendar, Users, HelpCircle } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "2",
    date: "",
    time: "20:00",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const addressText = "Krishna Nilayam, Plot No. 66, Kapra Rd, Nethaji Nagar, Dr. A. S. Rao Nagar, Secunderabad, Telangana 500103";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(addressText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    // Simulate submission
    setFormSubmitted(true);
  };

  return (
    <>
      <Header />

      <main className="flex-1 bg-[#090B11] pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs text-primary font-bold uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">
              Locate & Connect
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              Contact Toss 'N Turn
            </h1>
            <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
              Find us in Secunderabad or reach out directly to place orders, reserve tables, or ask questions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            {/* Contact Details & Operating Hours (5 Columns) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#121520] border border-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
                <h3 className="text-xl font-bold text-white tracking-tight">Get In Touch</h3>
                
                <div className="space-y-6">
                  {/* Address Card */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Our Address</p>
                      <p className="text-slate-300 text-sm leading-relaxed">{addressText}</p>
                      <button
                        onClick={copyToClipboard}
                        className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-white transition mt-1"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400 font-medium">Copied to Clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Hours Card */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Operating Hours</p>
                      <p className="text-slate-300 text-sm font-semibold mt-1">5:00 PM – 3:00 AM</p>
                      <p className="text-slate-500 text-xs mt-1">Open seven days a week, including public holidays.</p>
                    </div>
                  </div>

                  {/* Phone & WhatsApp Quick Actions */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Call / Message</p>
                      <p className="text-slate-300 text-sm mt-1">
                        Phone:{" "}
                        <a href="tel:+917075797197" className="text-white font-bold hover:text-primary transition">
                          +91 707 579 7197
                        </a>
                      </p>
                      <p className="text-slate-300 text-sm">
                        WhatsApp:{" "}
                        <a
                          href="https://wa.me/917075797197"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-400 font-bold hover:underline"
                        >
                          wa.me/917075797197
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct Action buttons */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-950">
                  <a
                    href="tel:+917075797197"
                    className="py-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-300 font-bold text-xs uppercase tracking-wider text-center transition"
                  >
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/917075797197"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 font-bold text-xs uppercase tracking-wider text-center transition"
                  >
                    WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>

            {/* Table Reservation / Order Inquiry Form (7 Columns) */}
            <div className="lg:col-span-7">
              <div className="bg-[#121520] border border-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl">
                {!formSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-white tracking-tight">Late-Night Reservation & Inquiry</h3>
                      <p className="text-slate-500 text-xs">
                        Planning to visit after midnight with a group? Or want to pre-book a delivery slot? Submit this form.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                          Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your Name"
                          className="w-full px-4 py-3 bg-slate-950/70 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-650 focus:outline-none focus:border-primary/60 transition"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. +91 99999 99999"
                          className="w-full px-4 py-3 bg-slate-950/70 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-650 focus:outline-none focus:border-primary/60 transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {/* Guests Count */}
                      <div className="space-y-2">
                        <label htmlFor="guests" className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          <span>Guests</span>
                        </label>
                        <select
                          id="guests"
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-950/70 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-primary/60 transition"
                        >
                          {[1, 2, 3, 4, 5, 6, "7+"].map((num) => (
                            <option key={num} value={num} className="bg-slate-950">
                              {num} {num === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Date */}
                      <div className="space-y-2">
                        <label htmlFor="date" className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Date</span>
                        </label>
                        <input
                          id="date"
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-950/70 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-primary/60 transition"
                        />
                      </div>

                      {/* Time Slot */}
                      <div className="space-y-2">
                        <label htmlFor="time" className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Time Slot</span>
                        </label>
                        <select
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-950/70 border border-slate-800 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-primary/60 transition"
                        >
                          {[
                            "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", 
                            "23:00", "00:00", "01:00", "02:00"
                          ].map((time) => {
                            const hr = parseInt(time.split(":")[0]);
                            const displayTime = hr >= 12 
                              ? `${hr === 12 ? 12 : hr - 12}:00 PM` 
                              : `${hr === 0 ? 12 : hr}:00 AM`;
                            return (
                              <option key={time} value={time} className="bg-slate-950">
                                {displayTime}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    </div>

                    {/* Special Instructions / Message */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                        Special Instructions / Items to Order
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Mention any food allergies, special requests, or pre-ordered dishes..."
                        className="w-full px-4 py-3 bg-slate-950/70 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-650 focus:outline-none focus:border-primary/60 transition resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-widest rounded-xl shadow-lg glow-orange flex items-center justify-center gap-2 transition active:scale-[0.98]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Midnight Inquiry</span>
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-12 space-y-6 animate-fade-in">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto glow-red-sm animate-bounce">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black text-white">Inquiry Received!</h3>
                      <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
                        Thank you, <span className="text-white font-semibold">{formData.name}</span>. We've logged your request for {formData.guests} guests on {formData.date || "today"} at {formData.time}.
                      </p>
                      <p className="text-slate-500 text-xs max-w-xs mx-auto mt-2">
                        We will follow up via SMS/Call on <span className="text-slate-400 font-semibold">{formData.phone}</span> shortly to confirm your booking.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          name: "",
                          phone: "",
                          guests: "2",
                          date: "",
                          time: "20:00",
                          message: "",
                        });
                      }}
                      className="px-6 py-3 rounded-xl bg-slate-950 border border-slate-800 hover:bg-slate-900 text-slate-300 text-xs font-bold uppercase tracking-wider transition"
                    >
                      Submit Another Request
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="bg-[#121520] border border-slate-900 rounded-3xl p-4 shadow-xl overflow-hidden space-y-4">
            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-950">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <MapPin className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Find Us On Google Maps</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Located at Krishna Nilayam on Kapra Road, Dr. A. S. Rao Nagar</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Krishna+Nilayam,+Kapra+Rd,+Nethaji+Nagar,+Dr.+A.+S.+Rao+Nagar,+Secunderabad,+Telangana+500103"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-300 font-bold text-xs uppercase tracking-wider text-center transition flex items-center justify-center gap-1.5 shrink-0"
              >
                <span>Open in Google Maps</span>
                <HelpCircle className="w-3.5 h-3.5 text-primary" />
              </a>
            </div>
            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-900">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.513476483584!2d78.5583344!3d17.4829971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9bcf1bf5fb07%3A0xcad2c28659d57a!2sDr.%20A.S.%20Rao%20Nagar%2C%20Secunderabad%2C%20Telangana%20500062!5e0!3m2!1sen!2sin!4v1718610000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale contrast-125 opacity-70"
                title="Toss N Turn Restaurant Location Google Map"
              ></iframe>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
