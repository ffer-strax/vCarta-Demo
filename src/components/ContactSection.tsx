"use client";

import React from "react";
import { MapPin, Clock, Phone } from "lucide-react";
import { BusinessData } from "@/types/menu";

interface ContactSectionProps {
  data: BusinessData;
}

export default function ContactSection({ data }: ContactSectionProps) {
  return (
    <section id="contacto" className="py-20 px-4 bg-gradient-to-b from-zinc-950 to-black text-white border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold-500 uppercase tracking-widest text-xs font-semibold">Ubicación & Contacto</span>
          <h2 className="font-serif text-3xl md:text-4xl mt-2 mb-4 font-light tracking-wide">
            Visítanos u Ordena
          </h2>
          <div className="w-16 h-[1px] bg-gold-500/50 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Info Card Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-zinc-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-sm">
            
            {/* Address */}
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-gold-950/50 border border-gold-800/30 rounded-xl text-gold-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-gold-300 mb-1">Dirección</h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  {data.fullAddress}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-gold-950/50 border border-gold-800/30 rounded-xl text-gold-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="w-full">
                <h3 className="font-serif text-lg font-medium text-gold-300 mb-2">Horarios Detallados</h3>
                <div className="space-y-1.5 w-full">
                  {data.detailedHours.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm text-zinc-400 font-light">
                      <span className="font-medium text-zinc-300">{item.days}:</span>
                      <span>{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Telephone & Socials */}
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-gold-950/50 border border-gold-800/30 rounded-xl text-gold-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-gold-300 mb-1">Llámanos</h3>
                <a 
                  href={`tel:${data.phone}`} 
                  className="text-sm text-zinc-300 hover:text-gold-400 transition-colors duration-300 block font-medium mb-3"
                >
                  {data.phoneFormatted}
                </a>

                {/* Social media inside card */}
                <div className="flex items-center gap-3">
                  {data.socials.instagram && (
                    <a
                      href={data.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white/5 hover:bg-gold-500/10 border border-white/10 hover:border-gold-500/40 rounded-lg text-gray-400 hover:text-gold-400 transition-all duration-300"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                      className="p-2 bg-white/5 hover:bg-gold-500/10 border border-white/10 hover:border-gold-500/40 rounded-lg text-gray-400 hover:text-gold-400 transition-all duration-300"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.73 4.12 1.12 1.09 2.63 1.63 4.16 1.7v3.9c-1.74-.06-3.41-.65-4.8-1.73-.02 2.3-.01 4.59-.02 6.89-.09 2.1-.81 4.18-2.18 5.79-1.57 1.87-3.95 2.97-6.4 2.99-2.28.06-4.59-.72-6.26-2.27-1.92-1.73-2.91-4.39-2.61-6.97.24-2.23 1.39-4.32 3.19-5.65 1.74-1.31 3.99-1.9 6.2-1.6v3.91c-1.12-.22-2.31.06-3.19.78-.96.77-1.47 2-1.39 3.23.06 1.15.69 2.22 1.66 2.82 1.04.66 2.37.7 3.44.1 1.05-.56 1.72-1.66 1.77-2.85.04-3.48.02-6.96.03-10.43v-.01z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Google Maps Column */}
          <div className="lg:col-span-7 h-[350px] lg:h-auto min-h-[300px] w-full rounded-3xl overflow-hidden border border-white/10 shadow-xl relative">
            <iframe
              src={data.googleMapsEmbedUrl}
              className="absolute inset-0 w-full h-full grayscale opacity-75 hover:grayscale-0 hover:opacity-90 transition-all duration-500"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Google Maps"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
