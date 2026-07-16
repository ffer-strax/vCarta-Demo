"use client";

import React from "react";
import { MapPin, Clock, Phone } from "lucide-react";
import { BusinessData } from "@/types/menu";

interface HeroSectionProps {
  data: BusinessData;
}

export default function HeroSection({ data }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 pb-16 pt-32 overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
        style={{ backgroundImage: `url('${data.heroImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/40 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-4xl w-full flex flex-col items-center px-4">
        {/* Decorative Golden Line */}
        <div className="w-12 h-[1px] bg-gold-400 mb-6" />

        {/* Business Name */}
        <h1 className="font-serif text-5xl md:text-7xl font-light tracking-wide text-white mb-4 drop-shadow-md">
          {data.name}
        </h1>

        {/* Tagline */}
        {data.tagline && (
          <p className="text-gold-200/90 text-sm md:text-base font-light max-w-2xl uppercase tracking-widest mb-8 px-4 leading-relaxed">
            {data.tagline}
          </p>
        )}

        {/* Quick Info Grid */}
        <div className="w-full max-w-2xl mb-12 flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16 text-center">
          <div className="flex flex-col items-center text-gray-300">
            <div className="p-2 bg-gold-950/50 border border-gold-800/30 rounded-lg text-gold-400 mb-2">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider">Ubicación</p>
              <p className="text-sm font-medium">{data.shortAddress}</p>
            </div>
          </div>

          <div className="flex flex-col items-center text-gray-300">
            <div className="p-2 bg-gold-950/50 border border-gold-800/30 rounded-lg text-gold-400 mb-2">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider">Horario de hoy</p>
              <p className="text-sm font-medium">{data.hoursSummary}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons & Socials */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          {/* Call / WhatsApp Button */}
          <a
            href={data.socials.whatsapp || `tel:${data.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-black font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-gold-500/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto text-sm tracking-wider uppercase"
          >
            <Phone className="w-4 h-4 fill-current" />
            <span>Ordenar por WhatsApp</span>
          </a>

          {/* Social Icons Row */}
          <div className="flex items-center gap-3 mt-4 sm:mt-0">
            {data.socials.instagram && (
              <a
                href={data.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-3 bg-white/5 hover:bg-gold-500/10 border border-white/10 hover:border-gold-500/40 rounded-full text-gray-400 hover:text-gold-400 transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            )}

            {data.socials.tiktok && (
              <a
                href={data.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="p-3 bg-white/5 hover:bg-gold-500/10 border border-white/10 hover:border-gold-500/40 rounded-full text-gray-400 hover:text-gold-400 transition-all duration-300"
              >
                {/* Custom SVG TikTok Icon */}
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.73 4.12 1.12 1.09 2.63 1.63 4.16 1.7v3.9c-1.74-.06-3.41-.65-4.8-1.73-.02 2.3-.01 4.59-.02 6.89-.09 2.1-.81 4.18-2.18 5.79-1.57 1.87-3.95 2.97-6.4 2.99-2.28.06-4.59-.72-6.26-2.27-1.92-1.73-2.91-4.39-2.61-6.97.24-2.23 1.39-4.32 3.19-5.65 1.74-1.31 3.99-1.9 6.2-1.6v3.91c-1.12-.22-2.31.06-3.19.78-.96.77-1.47 2-1.39 3.23.06 1.15.69 2.22 1.66 2.82 1.04.66 2.37.7 3.44.1 1.05-.56 1.72-1.66 1.77-2.85.04-3.48.02-6.96.03-10.43v-.01z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes subtle-zoom {
          0% { transform: scale(1.02); }
          100% { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
}
