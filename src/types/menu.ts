export interface SocialLinks {
  instagram?: string;
  tiktok?: string;
  whatsapp?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  tags?: string[]; // e.g. ["Chef Choice", "Spicy", "Vegan", "Gluten Free"]
}

export interface MenuCategory {
  id: string;
  name: string; // e.g. "Desayunos", "Bebidas calientes"
  items: MenuItem[];
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
}

export interface BusinessHours {
  days: string;
  hours: string;
}

export interface BusinessData {
  name: string;
  tagline: string;
  shortAddress: string;
  fullAddress: string;
  phone: string;
  phoneFormatted: string; // For display, e.g. "+52 123 456 7890"
  googleMapsEmbedUrl: string;
  hoursSummary: string;
  detailedHours: BusinessHours[];
  socials: SocialLinks;
  heroImage: string;
  aboutText: string;
  gallery: GalleryItem[];
  menu: MenuCategory[];
}
