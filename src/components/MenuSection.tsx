"use client";

import React, { useState } from "react";
import { MenuCategory } from "@/types/menu";

interface MenuSectionProps {
  categories: MenuCategory[];
}

export default function MenuSection({ categories }: MenuSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    categories[0]?.id || ""
  );

  const activeCategory = categories.find((cat) => cat.id === activeCategoryId);

  return (
    <section id="menu" className="py-20 px-4 bg-zinc-950 text-white border-t border-white/5">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <span className="text-gold-500 uppercase tracking-widest text-xs font-semibold">Exquisiteces</span>
        <h2 className="font-serif text-3xl md:text-5xl mt-2 mb-4 font-light tracking-wide">
          Nuestro Menú
        </h2>
        <div className="w-16 h-[1px] bg-gold-500/50 mx-auto" />
      </div>

      {/* Tabs / Categories Selector */}
      <div className="max-w-4xl mx-auto mb-12 overflow-x-auto no-scrollbar scroll-smooth flex justify-start md:justify-center gap-2 pb-3 px-2">
        {categories.map((category) => {
          const isActive = category.id === activeCategoryId;
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategoryId(category.id)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                isActive
                  ? "bg-gold-500 text-black shadow-lg shadow-gold-500/10 font-semibold"
                  : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/5"
              }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>

      {/* Menu Items List */}
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="space-y-8 animate-fadeIn">
          {activeCategory?.items.map((item) => (
            <div
              key={item.id}
              className="group relative pb-6 border-b border-zinc-900 last:border-b-0 flex flex-col md:flex-row justify-between gap-2 md:gap-8 hover:translate-x-1 transition-transform duration-300"
            >
              <div className="flex-1">
                {/* Header row: Name */}
                <div className="flex items-center flex-wrap gap-2 mb-1.5">
                  <h3 className="font-serif text-lg md:text-xl font-medium tracking-wide text-zinc-100 group-hover:text-gold-300 transition-colors duration-300">
                    {item.name}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed max-w-xl">
                  {item.description}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-start justify-end shrink-0 pt-0.5">
                <span className="font-serif text-lg md:text-xl text-gold-400 font-medium">
                  ${item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global CSS to hide scrollbar but keep functionality */}
      <style jsx global>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        /* Hide scrollbar for IE, Edge and Firefox */
        .no-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
