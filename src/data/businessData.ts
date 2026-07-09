import { BusinessData } from "@/types/menu";

export const businessData: BusinessData = {
  name: "Maison & Café Gold",
  tagline: "Alta repostería y café de especialidad en una atmósfera dorada",
  shortAddress: "Polanco, CDMX",
  fullAddress: "Av. Campos Elíseos 120, Polanco, Miguel Hidalgo, 11560 Ciudad de México, CDMX",
  phone: "+525512345678",
  phoneFormatted: "+52 55 1234 5678",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.6288307221085!2d-99.19142838459419!3d19.429990886887556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d201f7055743b1%3A0x6b7bd16972ef7876!2sCampos%20El%C3%ADseos%20120%2C%20Polanco%2C%20Miguel%20Hidalgo%2C%2011560%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1ses-419!2smx!4v1700000000000!5m2!1ses-419!2smx",
  hoursSummary: "Lun a Dom: 8:00 AM - 10:00 PM",
  detailedHours: [
    { days: "Lunes a Viernes", hours: "8:00 AM - 10:00 PM" },
    { days: "Sábado", hours: "9:00 AM - 11:00 PM" },
    { days: "Domingo", hours: "9:00 AM - 9:00 PM" }
  ],
  socials: {
    instagram: "https://instagram.com/maisoncafegold",
    tiktok: "https://tiktok.com/@maisoncafegold",
    whatsapp: "https://wa.me/525512345678?text=Hola,%20quisiera%20hacer%20una%20consulta."
  },
  heroImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200",
  aboutText: "Café de especialidad y repostería artesanal en Polanco.",
  gallery: [
    {
      id: "g1",
      imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600",
      caption: "Bowl de quinoa con aguacate y aderezo casero."
    },
    {
      id: "g2",
      imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600",
      caption: "Pizza artesanal de masa madre con prosciutto."
    },
    {
      id: "g3",
      imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600",
      caption: "Café de especialidad preparado por baristas."
    },
    {
      id: "g4",
      imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600",
      caption: "Croissants horneados diariamente en nuestro taller."
    },
    {
      id: "g5",
      imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600",
      caption: "Salón principal con iluminación cálida."
    },
    {
      id: "g6",
      imageUrl: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600",
      caption: "Mousse de chocolate amargo 70% cacao."
    },
    {
      id: "g7",
      imageUrl: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600",
      caption: "Método de filtrado manual de café."
    },
    {
      id: "g8",
      imageUrl: "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=600",
      caption: "Tarta cremosa con frutos rojos silvestres."
    },
    {
      id: "g9",
      imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600",
      caption: "Corte de res black angus a la parrilla."
    }
  ],
  menu: [
    {
      id: "desayunos",
      name: "Desayunos",
      items: [
        {
          id: "d1",
          name: "Chilaquiles Dorados",
          description: "Totopos crujientes bañados en salsa verde tatemada con crema de rancho, queso cotija rallado, cebolla morada y cilantro fresco. Agrega pollo o huevo al gusto.",
          price: 185,
          tags: ["Clásico", "Picante"]
        },
        {
          id: "d2",
          name: "Avocado Toast Trufado",
          description: "Pan de masa madre tostado, puré de aguacate sazonado con sal de grano, tomate cherry confitado, huevo poché y un toque de aceite de trufa blanca.",
          price: 210,
          tags: ["Recomendado", "Vegetariano"]
        },
        {
          id: "d3",
          name: "Huevos Benedictinos Maison",
          description: "Dos huevos poché montados sobre muffins ingleses hechos en casa, lomo canadiense premium, cubiertos con salsa holandesa tersa al limón.",
          price: 225
        }
      ]
    },
    {
      id: "comidas",
      name: "Platillos Fuertes",
      items: [
        {
          id: "c1",
          name: "Salmón Grillado al Eneldo",
          description: "Filete de salmón fresco a la parrilla sobre cama de puré de camote amarillo, bañado con reducción de mantequilla cítrica y eneldo.",
          price: 360,
          tags: ["Saludable"]
        },
        {
          id: "c2",
          name: "Fetuccini Trufado con Setas",
          description: "Pasta fresca fetuccini en emulsión de parmesano reggiano, mantequilla de trufa negra, setas silvestres salteadas y lascas de trufa fresca.",
          price: 295,
          tags: ["Vegetariano", "Destacado"]
        },
        {
          id: "c3",
          name: "Burger de Res Black Angus",
          description: "200g de jugosa carne black angus, queso cheddar maduro fundido, tocino crujiente, cebolla caramelizada al vino tinto en pan brioche dorado.",
          price: 275
        }
      ]
    },
    {
      id: "bebidas-calientes",
      name: "Bebidas Calientes",
      items: [
        {
          id: "bc1",
          name: "Flat White de Especialidad",
          description: "Doble shot de espresso con una fina y sedosa capa de leche emulsionada. Café origen Oaxaca con notas a chocolate y nuez.",
          price: 65,
          tags: ["Barista Pick"]
        },
        {
          id: "bc2",
          name: "Dirty Chai Latte",
          description: "Mezcla artesanal de té negro con especias (canela, cardamomo, clavo, jengibre) emulsionada con leche y un shot de espresso.",
          price: 75
        },
        {
          id: "bc3",
          name: "Chocolate Caliente al Oaxaqueño",
          description: "Chocolate artesanal 70% cacao preparado con agua o leche de tu elección, aromatizado con vaina de vainilla de Papantla y un toque de canela.",
          price: 70
        }
      ]
    },
    {
      id: "bebidas-frias",
      name: "Bebidas Frías",
      items: [
        {
          id: "bf1",
          name: "Espresso Tonic",
          description: "Shot doble de espresso de especialidad vertido sobre agua tónica premium con hielo y una rodaja de limón deshidratado.",
          price: 75,
          tags: ["Fresco"]
        },
        {
          id: "bf2",
          name: "Cold Brew infusionado con Naranja",
          description: "Café extraído en frío por 18 horas, infusionado con cáscaras de naranja valencia orgánica. Extremadamente refrescante.",
          price: 80
        },
        {
          id: "bf3",
          name: "Matcha Iced Latte",
          description: "Matcha ceremonial japonés grado premium batido tradicionalmente y servido sobre leche fría y hielo.",
          price: 85
        }
      ]
    },
    {
      id: "postres",
      name: "Postres",
      items: [
        {
          id: "p1",
          name: "Mousse de Chocolate Amargo 70%",
          description: "Mousse de chocolate de origen premium, textura aireada, base crujiente de avellana, coronado con una lámina de oro comestible de 24k.",
          price: 145,
          tags: ["Firma"]
        },
        {
          id: "p2",
          name: "Milhojas de Vainilla de Papantla",
          description: "Capas crujientes de hojaldre caramelizado intercaladas con crema pastelera suave de vainilla natural de Papantla y frutos rojos frescos.",
          price: 130
        },
        {
          id: "p3",
          name: "Tartaleta de Higo y Pistache",
          description: "Masa sablée crujiente rellena de crema frangipane de pistache y decorada con higos frescos locales y miel de azahar.",
          price: 135
        }
      ]
    }
  ]
};
