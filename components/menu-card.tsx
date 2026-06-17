import React from "react";
import Image from "next/image";
import { MessageCircle, Flame } from "lucide-react";

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  spicyLevel: number;
  isVeg: boolean;
  image: string;
}

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  // Precompile WhatsApp order text
  const whatsappText = encodeURIComponent(
    `Hi Toss 'N Turn, I would like to order: ${item.name} (Qty: 1). Please confirm.`
  );
  const whatsappUrl = `https://wa.me/917075797197?text=${whatsappText}`;

  return (
    <div className="group bg-[#121520] border border-slate-800/80 hover:border-slate-700/80 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between shadow-xl">
      {/* Food Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-900">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-w-7xl) 33vw, 100vw"
          className="object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
        />
        {/* Overlay Darken */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

        {/* Veg/Non-Veg Badge */}
        <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 border border-white/10">
          <span
            className={`w-3 h-3 rounded-full flex items-center justify-center border ${
              item.isVeg ? "border-emerald-500" : "border-rose-500"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                item.isVeg ? "bg-emerald-500" : "bg-rose-500"
              }`}
            />
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-200">
            {item.isVeg ? "Veg" : "Non-Veg"}
          </span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 right-4 bg-primary/95 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1.5 rounded-lg shadow-lg">
          {item.category}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-lg text-white group-hover:text-primary transition duration-200 line-clamp-1">
              {item.name}
            </h3>
            <span className="text-primary font-bold text-lg shrink-0">
              ₹{item.price}
            </span>
          </div>

          <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-4">
            {item.description}
          </p>
        </div>

        <div>
          {/* Metadata: Spicy Level */}
          <div className="flex items-center justify-between border-t border-slate-900 pt-4 mb-4">
            <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">
              Spice Meter
            </span>
            <div className="flex gap-0.5" aria-label={`Spicy level: ${item.spicyLevel}/3`}>
              {item.spicyLevel > 0 ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <Flame
                    key={i}
                    className={`w-4 h-4 ${
                      i < item.spicyLevel
                        ? "text-rose-500 fill-rose-500 animate-pulse"
                        : "text-slate-800"
                    }`}
                  />
                ))
              ) : (
                <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">
                  Mild
                </span>
              )}
            </div>
          </div>

          {/* Action WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-slate-900 border border-slate-800 hover:bg-primary hover:border-primary text-slate-300 hover:text-white font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
