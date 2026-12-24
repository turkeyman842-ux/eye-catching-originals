import heroInterior from "@/assets/hero-interior.jpg.asset.json";
import chairLeather from "@/assets/chair-leather.jpg.asset.json";
import shopCorridor from "@/assets/shop-corridor.jpg.asset.json";
import shaveBrush from "@/assets/shave-brush.jpg.asset.json";
import beardScissors from "@/assets/beard-scissors.jpg.asset.json";
import straightRazor from "@/assets/straight-razor.jpg.asset.json";
import hotShave from "@/assets/hot-shave.jpg.asset.json";
import sideFade from "@/assets/side-fade.jpg.asset.json";
import texturedCrop from "@/assets/textured-crop.jpg.asset.json";
import beardLineup from "@/assets/beard-lineup.jpg.asset.json";
import curlFade from "@/assets/curl-fade.jpg.asset.json";
import clipperDetail from "@/assets/clipper-detail.jpg.asset.json";
import shopFloor from "@/assets/shop-floor.jpg.asset.json";
import classicService from "@/assets/classic-service.jpg.asset.json";
import neckTrim from "@/assets/neck-trim.jpg.asset.json";
import toolsFlatlay from "@/assets/tools-flatlay.jpg.asset.json";
import barberTomas from "@/assets/barber-tomas.jpg.asset.json";
import barberElias from "@/assets/barber-elias.jpg.asset.json";
import barberMarcus from "@/assets/barber-marcus.jpg.asset.json";
import barberJules from "@/assets/barber-jules.jpg.asset.json";

/** Fictional business details for a portfolio demonstration. */
export const SHOP = {
  name: "Crown & Co.",
  established: 2011,
  phone: "(718) 555-0142",
  phoneHref: "tel:+17185550142",
  email: "hello@crownandco.example",
  street: "214 Mercer Lane",
  city: "Brooklyn, NY 11201",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("214 Mercer Lane, Brooklyn, NY 11201"),
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "TikTok", href: "https://www.tiktok.com/" },
  ],
} as const;

export const IMAGES = {
  hero: heroInterior.url,
  chair: chairLeather.url,
  corridor: shopCorridor.url,
  shaveBrush: shaveBrush.url,
  beardScissors: beardScissors.url,
  straightRazor: straightRazor.url,
  hotShave: hotShave.url,
  sideFade: sideFade.url,
  texturedCrop: texturedCrop.url,
  beardLineup: beardLineup.url,
  curlFade: curlFade.url,
  clipperDetail: clipperDetail.url,
  shopFloor: shopFloor.url,
  classicService: classicService.url,
  neckTrim: neckTrim.url,
  tools: toolsFlatlay.url,
} as const;

export type ServiceCategory = "Cuts" | "Shaves & Beards" | "Rituals";

export type Service = {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  minutes: number;
  description: string;
};

export const SERVICES: readonly Service[] = [
  {
    id: "signature-cut",
    name: "The Signature Cut",
    category: "Cuts",
    price: 48,
    minutes: 45,
    description:
      "Consultation, precision cut, wash and a hot-towel neck finish. The one most regulars keep.",
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    category: "Cuts",
    price: 52,
    minutes: 50,
    description:
      "A seamless blend from skin to length, finished with a straight-razor line-up.",
  },
  {
    id: "scissor-cut",
    name: "Long Scissor Cut",
    category: "Cuts",
    price: 58,
    minutes: 60,
    description:
      "Shears only. Shape, movement and weight for medium to long hair, styled to leave the shop.",
  },
  {
    id: "clipper-cut",
    name: "Clipper Cut",
    category: "Cuts",
    price: 34,
    minutes: 30,
    description: "One or two guards, clean edges, no fuss. In and out, done properly.",
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    category: "Shaves & Beards",
    price: 45,
    minutes: 40,
    description:
      "Steamed towels, warm lather and a straight razor, closed with a cold towel and balm.",
  },
  {
    id: "beard-sculpt",
    name: "Beard Sculpt",
    category: "Shaves & Beards",
    price: 30,
    minutes: 25,
    description: "Shape, taper and razor-sharp cheek and neck lines, finished with beard oil.",
  },
  {
    id: "the-crown",
    name: "The Crown",
    category: "Rituals",
    price: 92,
    minutes: 60,
    description:
      "Our full sitting: signature cut, beard sculpt or shave, scalp massage and a pour from the bar.",
  },
] as const;

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  "Cuts",
  "Shaves & Beards",
  "Rituals",
];

export type Barber = {
  id: string;
  name: string;
  firstName: string;
  role: string;
  years: number;
  bio: string;
  specialties: readonly string[];
  image: string;
};

export const BARBERS: readonly Barber[] = [
  {
    id: "tomas",
    name: "Tomás Reyes",
    firstName: "Tomás",
    role: "Founder & Master Barber",
    years: 24,
    bio: "Tomás learned the trade in his uncle's two-chair shop and opened Crown & Co. to give the craft the room it deserves. He still sharpens his own razors every Monday.",
    specialties: ["Straight-razor shaves", "Classic tapers", "Scissor work"],
    image: barberTomas.url,
  },
  {
    id: "elias",
    name: "Elias Ward",
    firstName: "Elias",
    role: "Senior Barber",
    years: 11,
    bio: "Quiet, exacting and slightly obsessed with blends. Elias is the reason half the neighbourhood has stopped saying 'just a little off the sides'.",
    specialties: ["Skin fades", "Line-ups", "Modern crops"],
    image: barberElias.url,
  },
  {
    id: "marcus",
    name: "Marcus Bell",
    firstName: "Marcus",
    role: "Barber & Shave Specialist",
    years: 8,
    bio: "Marcus treats a beard like tailoring: structure first, detail second. Expect an honest opinion and the best hot towel in the borough.",
    specialties: ["Beard sculpting", "Hot towel shaves", "Side parts"],
    image: barberMarcus.url,
  },
  {
    id: "jules",
    name: "Jules Okafor",
    firstName: "Jules",
    role: "Barber",
    years: 6,
    bio: "Texture is Jules's language. Curls, coils and longer lengths get shaped with patience, never forced into something they aren't.",
    specialties: ["Curls & coils", "Long hair", "Textured fades"],
    image: barberJules.url,
  },
] as const;

/** Opening hours indexed by JavaScript weekday (0 = Sunday). Hours are 24h, shop local time. */
export const OPENING_HOURS: readonly { day: string; open: number; close: number }[] = [
  { day: "Sunday", open: 10, close: 15 },
  { day: "Monday", open: 0, close: 0 },
  { day: "Tuesday", open: 9, close: 19 },
  { day: "Wednesday", open: 9, close: 19 },
  { day: "Thursday", open: 9, close: 19 },
  { day: "Friday", open: 9, close: 19 },
  { day: "Saturday", open: 9, close: 17 },
];

export function formatHour(hour: number): string {
  const suffix = hour >= 12 ? "PM" : "AM";
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h} ${suffix}`;
}

export function hoursLabel(entry: { open: number; close: number }): string {
  return entry.close <= entry.open
    ? "Closed"
    : `${formatHour(entry.open)} – ${formatHour(entry.close)}`;
}

export const GALLERY: readonly { src: string; alt: string; caption: string; tall?: boolean }[] = [
  { src: sideFade.url, alt: "Barber combing a fresh mid fade", caption: "Mid fade, comb finish" },
  { src: beardLineup.url, alt: "Beard being lined up with a trimmer", caption: "Beard line-up", tall: true },
  { src: chairLeather.url, alt: "Tufted leather barber chair", caption: "Chair No. 2" },
  { src: straightRazor.url, alt: "Straight-razor shave in low light", caption: "Straight-razor shave" },
  { src: curlFade.url, alt: "Barber shaping a curly top fade", caption: "Curl top, low fade", tall: true },
  { src: texturedCrop.url, alt: "Textured crop being styled", caption: "Textured crop" },
  { src: shaveBrush.url, alt: "Lather applied with a shaving brush", caption: "Warm lather" },
  { src: shopCorridor.url, alt: "Row of barber stations under pendant lights", caption: "The floor, before open", tall: true },
  { src: toolsFlatlay.url, alt: "Clippers, shears and pomade on slate", caption: "Tools of the house" },
  { src: neckTrim.url, alt: "Neckline being cleaned up with clippers", caption: "Neckline detail" },
  { src: classicService.url, alt: "Barber in braces finishing a cut", caption: "Finishing touches", tall: true },
  { src: hotShave.url, alt: "Hot towel shave in progress", caption: "Hot towel service" },
  { src: clipperDetail.url, alt: "Clipper detail work around the ear", caption: "Detail work" },
  { src: shopFloor.url, alt: "Barber at work on the shop floor", caption: "Saturday, 11 AM" },
  { src: beardScissors.url, alt: "Beard trimmed with scissors", caption: "Scissor-over-comb beard" },
];
