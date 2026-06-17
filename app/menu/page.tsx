"use client";

import React, { useState, useMemo } from "react";
import { Search, Flame, Leaf, UtensilsCrossed, AlertCircle, ShoppingBag } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MenuCard, { MenuItem } from "@/components/menu-card";
import menuData from "@/data/menu.json";

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dietFilter, setDietFilter] = useState<"All" | "Veg" | "NonVeg">("All");

  const categories = ["All", "Appetizers", "Mains", "Desserts", "Beverages"];

  // Filter items based on category, search query, and veg/non-veg toggle
  const filteredItems = useMemo(() => {
    return (menuData as MenuItem[]).filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDiet =
        dietFilter === "All" ||
        (dietFilter === "Veg" && item.isVeg) ||
        (dietFilter === "NonVeg" && !item.isVeg);

      return matchesCategory && matchesSearch && matchesDiet;
    });
  }, [searchQuery, selectedCategory, dietFilter]);

  return (
    <>
      <Header />

      <main className="flex-1 bg-[#090B11] pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Menu Header */}
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs text-primary font-bold uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">
              Sizzle & Taste
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              Toss 'N Turn Menu
            </h1>
            <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
              Explore our freshly prepared late-night treats. Filter by category or dietary preferences and order directly on WhatsApp.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="bg-[#121520] border border-slate-900 rounded-3xl p-6 mb-12 shadow-xl space-y-6">
            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
              {/* Search Field */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search for biryani, kebabs, desserts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-950/70 border border-slate-800 rounded-2xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/60 transition"
                />
              </div>

              {/* Diet Veg/Non-Veg Filter */}
              <div className="flex bg-slate-950/60 p-1.5 rounded-2xl border border-slate-800 self-start lg:self-center shrink-0">
                <button
                  onClick={() => setDietFilter("All")}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
                    dietFilter === "All"
                      ? "bg-slate-850 text-white shadow-md border border-slate-700/30"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  All Food
                </button>
                <button
                  onClick={() => setDietFilter("Veg")}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition ${
                    dietFilter === "Veg"
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-md"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Leaf className="w-3.5 h-3.5" />
                  <span>Veg Only</span>
                </button>
                <button
                  onClick={() => setDietFilter("NonVeg")}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition ${
                    dietFilter === "NonVeg"
                      ? "bg-rose-500/20 text-rose-400 border border-rose-500/30 shadow-md"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  <span>Non-Veg</span>
                </button>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-none border-t border-slate-950 pt-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest shrink-0 transition ${
                    selectedCategory === category
                      ? "bg-primary text-white glow-orange-sm"
                      : "bg-slate-950 hover:bg-slate-850 text-slate-400 hover:text-slate-200 border border-slate-800"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Spicy Guide Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-slate-950 rounded-2xl border border-slate-900/60 mb-8 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="font-semibold uppercase tracking-wider text-slate-500">Spice Meter Key:</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <span>Mild Spicy</span>
                </span>
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <span>Medium</span>
                </span>
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <span>Extremely Hot</span>
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500">
              <ShoppingBag className="w-4 h-4 text-primary shrink-0" />
              <span>Ordering directly via WhatsApp is quick and easy!</span>
            </div>
          </div>

          {/* Menu Grid */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-[#121520] border border-slate-900 rounded-3xl space-y-4">
              <div className="inline-flex p-4 rounded-full bg-slate-950 border border-slate-800 text-slate-600 mb-2">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-white font-bold text-lg">No Items Match Your Filters</h3>
              <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
                Try resetting your search query, selecting "All Food", or switching to another category.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setDietFilter("All");
                }}
                className="mt-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-wider transition active:scale-95"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
