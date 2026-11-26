import type { RoomType } from "./booking";

export interface RoomInfo {
  id: string;
  name: RoomType;
  tagline: string;
  rateFormatted: string;
  rateNumeric: number;
  rateNote: string;
  capacityLabel: string;
  description: string;
  features: [string, string, string];
  imageBase: string;
  imageAlt: string;
}

export interface AmenityItem {
  number: string;
  title: string;
  detail: string;
  note: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  imageBase: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
}

export const HOTEL_FACTS = {
  name: "Five Arrowz Hotel",
  descriptor: "Close to Mumbai International Airport",
  neighbourhood: "Sakinaka, Mumbai",
  address: {
    full: "Ahuja Centre, Opp. Dattani Plaza, Safed Pool, Near MTNL, A-Kurla Road, Sakinaka, Mumbai – 400072",
    building: "Ahuja Centre, Opp. Dattani Plaza",
    locality: "Safed Pool, Near MTNL, A-Kurla Road, Sakinaka",
    city: "Mumbai",
    region: "Maharashtra",
    postalCode: "400072",
    country: "IN",
  },
  phones: [
    {
      display: "+91 87792 22831",
      raw: "8779222831",
      href: "tel:+918779222831",
      label: "Primary Desk & WhatsApp",
    },
    {
      display: "+91 98923 99688",
      raw: "9892399688",
      href: "tel:+919892399688",
      label: "Reservations Line",
    },
  ],
  whatsappUrl: "https://wa.me/918779222831",
  email: "hotelfivearrowz@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hotel+Five+Arrowz+Safed+Pool+Sakinaka+Mumbai",
  pricingFootnote:
    "Rates are per night and include taxes. Call us for group and long-stay offers.",
} as const;

export const ROOMS: RoomInfo[] = [
  {
    id: "standard-room",
    name: "Standard Room",
    tagline: "Quiet Overnight Transit Quarter",
    rateFormatted: "₹2,500",
    rateNumeric: 2500,
    rateNote: "per night · taxes included",
    capacityLabel: "Up to 2 Guests",
    description:
      "Composed for late arrivals and early departures along the Andheri–Kurla corridor, pairing acoustic calm with crisp linens and climate control.",
    features: [
      "Air conditioning and Wi-Fi",
      "Double bed, 2 guests",
      "Attached bathroom",
    ],
    imageBase: "/media/room-standard",
    imageAlt:
      "Standard Room interior at Five Arrowz Hotel featuring a double bed with warm ivory linens, dark charcoal walls, gold cove light, and attached en-suite bathroom.",
  },
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    tagline: "Executive Layover & Business Chamber",
    rateFormatted: "₹3,500",
    rateNumeric: 3500,
    rateNote: "per night · taxes & breakfast included",
    capacityLabel: "Up to 2 Guests · Work Desk",
    description:
      "Expanded floor area with a dedicated executive work desk, in-room tea and coffee service, and morning breakfast included before your onward flight.",
    features: [
      "Larger room with work desk",
      "Smart TV and tea/coffee maker",
      "Breakfast included",
    ],
    imageBase: "/media/room-deluxe",
    imageAlt:
      "Deluxe Room interior at Five Arrowz Hotel with plush double bed, dark marble work desk, wall-mounted Smart TV, and brass tea and coffee tray.",
  },
  {
    id: "family-suite",
    name: "Family Suite",
    tagline: "Two-Zone Residence for Groups & Families",
    rateFormatted: "₹5,000",
    rateNumeric: 5000,
    rateNote: "per night · taxes & breakfast included",
    capacityLabel: "Sleeps up to 4 Guests · Sitting Area",
    description:
      "Generous suite layout with a separate sitting lounge and sleeping quarters for up to four travellers, ideal for international family connections and extended Mumbai stays.",
    features: [
      "Sleeps up to 4 guests",
      "Separate sitting area",
      "Breakfast included",
    ],
    imageBase: "/media/room-family-suite",
    imageAlt:
      "Family Suite interior at Five Arrowz Hotel showing a separate charcoal lounge sitting area and spacious sleeping quarters for up to four guests.",
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    number: "01",
    title: "Near the airport",
    detail: "Minutes from Mumbai International Airport",
    note: "Positioned on Andheri–Kurla Road at Safed Pool, Sakinaka for direct terminal access.",
  },
  {
    number: "02",
    title: "24-hour front desk",
    detail: "Check in at any hour",
    note: "Staffed round the clock for red-eye international arrivals and pre-dawn departures.",
  },
  {
    number: "03",
    title: "Airport pickup",
    detail: "Ask us to arrange a cab",
    note: "Coordinate your arrival or departure transfer directly with our front desk via phone or WhatsApp.",
  },
  {
    number: "04",
    title: "Free Wi-Fi",
    detail: "Fast internet in every room",
    note: "Uninterrupted wireless connectivity across all rooms and suites for flight check-ins and remote work.",
  },
  {
    number: "05",
    title: "Air-conditioned rooms",
    detail: "Clean, quiet and comfortable",
    note: "Individually climate-controlled interiors insulated from the bustle of the city outside.",
  },
  {
    number: "06",
    title: "Restaurant and room service",
    detail: "Meals delivered to your room",
    note: "Hot meals and refreshments brought directly to your door after a long journey.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "facade-dusk",
    title: "Arrival Forecourt at Dusk",
    caption: "Obsidian stone portico and warm brass light along Andheri–Kurla Road",
    imageBase: "/media/hero-poster",
    alt: "Boutique entrance of Five Arrowz Hotel at dusk with black marble facade, warm gold interior lighting, and an aircraft crossing the twilight sky above.",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "lobby-reception",
    title: "24-Hour Reception Salon",
    caption: "Honed black marble and brushed silver architectural screening",
    imageBase: "/media/gallery-lobby",
    alt: "Intimate reception lobby at Five Arrowz Hotel with black marble floors, monolith desk, and brushed gold and silver architectural screen.",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "breakfast-corner",
    title: "Morning Breakfast & Dining Corner",
    caption: "Nero Marquina stone tables set for early-flight morning service",
    imageBase: "/media/gallery-breakfast",
    alt: "Boutique breakfast and dining corner with dark marble tables, warm brass pendant lights, and ivory ceramic tableware.",
    spanClass: "md:col-span-4",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "family-suite-lounge",
    title: "Family Suite Lounge",
    caption: "Separate sitting room configured for up to four guests",
    imageBase: "/media/room-family-suite",
    alt: "Sitting area and bedroom perspective inside the Family Suite at Five Arrowz Hotel.",
    spanClass: "md:col-span-8",
    aspectClass: "aspect-[16/9]",
  },
  {
    id: "deluxe-workspace",
    title: "Deluxe Room Study & Tea Service",
    caption: "Dedicated desk, Smart TV and in-room tea and coffee station",
    imageBase: "/media/room-deluxe",
    alt: "Deluxe Room work desk and king bed with warm architectural lighting at Five Arrowz Hotel.",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "quiet-corridor",
    title: "Acoustic Guest Floor Corridor",
    caption: "Low-glare warm sconce lighting for late-night arrivals",
    imageBase: "/media/gallery-corridor",
    alt: "Quiet hotel corridor at Five Arrowz Hotel with dark charcoal walls, warm gold wall sconces, and brushed silver doorway trim.",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[4/5]",
  },
];
