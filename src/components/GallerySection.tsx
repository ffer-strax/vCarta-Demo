"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryItem } from "@/types/menu";

interface GallerySectionProps {
  aboutText: string;
  gallery: GalleryItem[];
}

export default function GallerySection({ aboutText, gallery }: GallerySectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320; // Matches typical card width + gap
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="nosotros" className="py-16 px-4 bg-gradient-to-b from-black to-zinc-950 text-white relative">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <span className="text-gold-500 uppercase tracking-widest text-xs font-semibold">Origen</span>
        <h2 className="font-serif text-3xl md:text-4xl mt-2 mb-4 font-light tracking-wide">
          Sobre Nosotros
        </h2>
        <div className="w-16 h-[1px] bg-gold-500/50 mx-auto mb-4" />
        <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
          {aboutText}
        </p>
      </div>

      {/* Gallery Wrap with Relative Arrows Positioning */}
      <div className="max-w-7xl mx-auto relative group">
        {/* Left Arrow Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-gold-500 border border-white/10 hover:border-gold-500 text-white hover:text-black transition-all duration-300 shadow-lg backdrop-blur-sm opacity-0 group-hover:opacity-100"
          aria-label="Deslizar izquierda"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Right Arrow Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-gold-500 border border-white/10 hover:border-gold-500 text-white hover:text-black transition-all duration-300 shadow-lg backdrop-blur-sm opacity-0 group-hover:opacity-100"
          aria-label="Deslizar derecha"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Horizontal Scroll Gallery Container */}
        <div
          ref={scrollContainerRef}
          className="overflow-x-auto flex gap-4 pb-4 px-2 snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {gallery.map((item) => (
            <div
              key={item.id}
              className="group/item relative flex-none w-[280px] sm:w-[320px] aspect-[4/3] overflow-hidden rounded-xl bg-zinc-900 border border-white/5 shadow-md transition-all duration-500 hover:border-gold-500/30 snap-start"
            >
              {/* Image */}
              <img
                src={item.imageUrl}
                alt={item.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/item:scale-110"
              />
              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover/item:opacity-80 transition-opacity duration-300" />
              
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 transform translate-y-0">
                <p className="text-xs text-gold-200/90 font-light tracking-wide line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden scrollbar styling utility */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
