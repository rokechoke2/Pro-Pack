import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://propackpapelera.com.ar",
    defaultLocale: "es",
  },
  business: {
    name: "Propack Papelera",
    legalName: "Propack Papelera",
    logoText: "Propack",
    logo: "/logo.jpg",
    phone: "+54 223 312-2345",
    whatsapp: "5492233122345",
    address: "Av. Montreal 980, Santa Clara del Mar",
    mapUrl: "https://maps.google.com/?q=Av.+Montreal+980+Santa+Clara+del+Mar",
    instagram: "Propack.santaclara",
    hours: {
      es: "Lunes a viernes de 8 a 18 hs · Sábados de 8 a 13 hs",
      en: "Mon to Fri 8am–6pm · Sat 8am–1pm",
    },
  },
  brand: {
    headingFont: "Archivo",
    bodyFont: "Inter",
  },
  sections: ["hero", "offerings", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Papelera mayorista en la costa",
      en: "Wholesale supplier on the coast",
    },
    title: {
      es: "Todo para tu negocio, en un solo lugar",
      en: "Everything your business needs, in one place",
    },
    subtitle: {
      es: "Limpieza, impresos, embalajes, librería y descartables. Abastecemos a las marcas más importantes de Mar del Plata, Santa Clara y Batán, con envíos sin cargo.",
      en: "Cleaning, printing, packaging, stationery and disposables. We supply the leading brands across Mar del Plata, Santa Clara and Batán, with free local delivery.",
    },
    ctaText: {
      es: "Pedí por WhatsApp",
      en: "Order on WhatsApp",
    },
    backgroundImage: "/hero.jpg",
  },
  offerings: {
    kind: "services",
    title: {
      es: "Qué ofrecemos",
      en: "What we offer",
    },
    subtitle: {
      es: "Cinco rubros, un solo proveedor para resolver todo lo que tu negocio necesita.",
      en: "Five categories, a single supplier to cover everything your business needs.",
    },
    items: [
      {
        slug: "limpieza",
        name: { es: "Limpieza", en: "Cleaning" },
        description: {
          es: "Productos de limpieza e higiene para mantener tu local y tu oficina siempre impecables.",
          en: "Cleaning and hygiene products to keep your shop and office spotless.",
        },
      },
      {
        slug: "impresos",
        name: { es: "Impresos", en: "Printing" },
        description: {
          es: "Facturas, remitos, talonarios y todo el papelerío comercial impreso con tu marca.",
          en: "Invoices, delivery notes, receipt books and all your branded commercial paperwork.",
        },
      },
      {
        slug: "embalajes",
        name: { es: "Embalajes", en: "Packaging" },
        description: {
          es: "Cajas, film, cinta y todo lo necesario para empaquetar y despachar seguro.",
          en: "Boxes, film, tape and everything you need to pack and ship safely.",
        },
      },
      {
        slug: "libreria",
        name: { es: "Librería", en: "Stationery" },
        description: {
          es: "Artículos de librería y oficina: del lápiz al insumo que usás todos los días.",
          en: "Stationery and office supplies: from the pencil to the items you use every day.",
        },
      },
      {
        slug: "descartables",
        name: { es: "Descartables", en: "Disposables" },
        description: {
          es: "Vasos, bolsas, bandejas y descartables para gastronomía y comercio.",
          en: "Cups, bags, trays and disposables for hospitality and retail.",
        },
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Quiénes somos",
      en: "Who we are",
    },
    title: {
      es: "Tu proveedor de confianza en la costa",
      en: "Your trusted supplier on the coast",
    },
    body: {
      es: [
        "Propack nació en Santa Clara del Mar para resolver algo simple: que cualquier comercio, oficina o emprendimiento de la zona consiga todo lo que necesita sin dar mil vueltas. Empezamos como una papelera de barrio y hoy abastecemos a muchas de las marcas más importantes de la región.",
        "Con sucursales en Mar del Plata, Santa Clara y Batán y envíos sin cargo, tenés limpieza, impresos, embalajes, librería y descartables siempre a mano. Atención cercana, precios de mayorista y la tranquilidad de que el pedido llega cuando lo necesitás.",
      ],
      en: [
        "Propack started in Santa Clara del Mar to solve something simple: letting any shop, office or small business in the area get everything it needs without running around. We began as a neighborhood paper store and today we supply many of the region's leading brands.",
        "With branches in Mar del Plata, Santa Clara and Batán and free delivery, you always have cleaning, printing, packaging, stationery and disposables within reach. Personal service, wholesale pricing and the peace of mind that your order arrives when you need it.",
      ],
    },
    highlights: [
      { value: "3", label: { es: "Sucursales", en: "Branches" } },
      { value: "5", label: { es: "Rubros", en: "Categories" } },
      { value: "100%", label: { es: "Compromiso", en: "Commitment" } },
    ],
    image: "/nosotros.png",
  },
  contact: {
    title: {
      es: "Hacé tu pedido",
      en: "Place your order",
    },
    subtitle: {
      es: "Escribinos por WhatsApp o dejanos tu mensaje y te pasamos precios y disponibilidad al toque.",
      en: "Message us on WhatsApp or leave us a note and we'll send prices and availability right away.",
    },
    whatsappMessage: {
      es: "¡Hola Propack! Quiero hacer un pedido / consulta.",
      en: "Hi Propack! I'd like to place an order / make an inquiry.",
    },
  },
  seo: {
    title: {
      es: "Propack Papelera — Limpieza, impresos y embalajes en Mar del Plata",
      en: "Propack Papelera — Cleaning, printing & packaging in Mar del Plata",
    },
    description: {
      es: "Papelera mayorista en Santa Clara del Mar. Limpieza, impresos, embalajes, librería y descartables con envíos sin cargo en Mar del Plata, Santa Clara y Batán.",
      en: "Wholesale paper supplier in Santa Clara del Mar. Cleaning, printing, packaging, stationery and disposables with free delivery across Mar del Plata, Santa Clara and Batán.",
    },
    keywords: [
      "papelera",
      "mar del plata",
      "santa clara del mar",
      "batán",
      "limpieza",
      "embalajes",
      "descartables",
      "impresos",
      "librería",
      "mayorista",
    ],
    ogImage: "/hero.jpg",
  },
};
