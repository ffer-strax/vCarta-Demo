"use client";

import React from "react";
import { BusinessData } from "@/types/menu";

interface FooterProps {
  data: BusinessData;
}

export default function Footer({ data }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 bg-black text-zinc-500 border-t border-white/5 text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center space-y-6">
        
        {/* Title */}
        <span className="font-serif text-xl text-zinc-300 font-light tracking-widest">
          {data.name}
        </span>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          {data.socials.instagram && (
            <a
              href={data.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-zinc-500 hover:text-gold-400 transition-colors duration-300"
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
              className="text-zinc-500 hover:text-gold-400 transition-colors duration-300"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.73 4.12 1.12 1.09 2.63 1.63 4.16 1.7v3.9c-1.74-.06-3.41-.65-4.8-1.73-.02 2.3-.01 4.59-.02 6.89-.09 2.1-.81 4.18-2.18 5.79-1.57 1.87-3.95 2.97-6.4 2.99-2.28.06-4.59-.72-6.26-2.27-1.92-1.73-2.91-4.39-2.61-6.97.24-2.23 1.39-4.32 3.19-5.65 1.74-1.31 3.99-1.9 6.2-1.6v3.91c-1.12-.22-2.31.06-3.19.78-.96.77-1.47 2-1.39 3.23.06 1.15.69 2.22 1.66 2.82 1.04.66 2.37.7 3.44.1 1.05-.56 1.72-1.66 1.77-2.85.04-3.48.02-6.96.03-10.43v-.01z" />
              </svg>
            </a>
          )}
        </div>

        {/* Branding & Attribution */}
        <div className="text-xs font-light text-zinc-600 tracking-wider">
          <p>© {currentYear} {data.name}. Todos los derechos reservados.</p>
          <p className="mt-1">
            Menú Digital diseñado por{" "}
            <a 
              href="https://ffer.io" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-500 hover:text-gold-400 font-medium transition-colors duration-300 underline underline-offset-4"
            >
              ffer.io
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}
