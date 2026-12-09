export type FunctionTheme =
  | "courtyard"
  | "starry"
  | "sunset"
  | "crimson"
  | "haldi"
  | "sangeet"
  | "mandap"
  | "vidaai";

export interface FunctionItem {
  id: string;
  name: string;
  subtitle?: string;
  date: string;
  day?: string;
  time: string;
  venue: string;
  city?: string;
  dressCode?: string;
  theme: FunctionTheme;
}

export interface InvitationProps {
  templateId?: string;
  auspiciousHeader: string;
  invocationShloka: string;
  openingSubtitle: string;
  hostLine: string;
  groomName: string;
  groomTitle?: string;
  groomParents: string;
  brideName: string;
  brideTitle?: string;
  brideParents: string;
  joinWord: string;
  monogram: string;
  weddingDate: string;
  weddingDay: string;
  weddingTime: string;
  primaryVenue: string;
  primaryCity: string;
  functions: FunctionItem[];
  closingQuote: string;
  rsvpTitle: string;
  rsvpNames: string[];
  couplePhoto: string;
  groomPhoto: string;
  bridePhoto: string;
  crestImage: string;
  musicTrack: string;
  accentColor?: string;
  secondaryColor?: string;
}

export const DEFAULT_INVITATION_PROPS: InvitationProps = {
  templateId: "royal-courtyard",
  auspiciousHeader: "॥ शुभविवाह ॥",
  invocationShloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  openingSubtitle: "Together with their families",
  hostLine: "Smt. Meera & Shri Rajesh Sharma request the honour of your presence at the auspicious wedding of",
  groomName: "Aarav",
  groomTitle: "Ayushman",
  groomParents: "S/o Smt. Meera & Shri Rajesh Sharma",
  brideName: "Ananya",
  brideTitle: "Ayushmati",
  brideParents: "D/o Smt. Kavita & Shri Vikram Verma",
  joinWord: "&",
  monogram: "AA",
  weddingDate: "12 December 2026",
  weddingDay: "Saturday",
  weddingTime: "07:00 PM Onwards",
  primaryVenue: "Rajwada Heritage Palace",
  primaryCity: "Udaipur, Rajasthan",
  functions: [
    {
      id: "ganesh-pujan",
      name: "Shri Ganesh Pujan",
      subtitle: "Auspicious Beginning",
      date: "10 December 2026",
      day: "Thursday",
      time: "11:00 AM",
      venue: "Sharma Residence",
      city: "Udaipur",
      dressCode: "Traditional Ethnic",
      theme: "courtyard",
    },
    {
      id: "haldi",
      name: "Sun Kissed Haldi",
      subtitle: "Phoolon Ki Holi",
      date: "11 December 2026",
      day: "Friday",
      time: "01:00 PM Onwards",
      venue: "Courtyard Lawn, Rajwada Palace",
      city: "Udaipur",
      dressCode: "Shades of Yellow",
      theme: "haldi",
    },
    {
      id: "sangeet",
      name: "Sangeet & Cocktail",
      subtitle: "An Evening of Music & Dance",
      date: "11 December 2026",
      day: "Friday",
      time: "07:30 PM Onwards",
      venue: "Starlight Darbar Hall",
      city: "Udaipur",
      dressCode: "Indo-Western Glam",
      theme: "sangeet",
    },
    {
      id: "wedding",
      name: "Shubh Vivah & Reception",
      subtitle: "Varmala, Pheras & Dinner",
      date: "12 December 2026",
      day: "Saturday",
      time: "07:00 PM Onwards",
      venue: "Rajwada Heritage Palace",
      city: "Udaipur, Rajasthan",
      dressCode: "Grace & Your Beautiful Smile",
      theme: "mandap",
    },
  ],
  closingQuote: "We can't wait to celebrate, laugh, dance, and make the prettiest memories with you all!",
  rsvpTitle: "RSVP • स्नेहीजन",
  rsvpNames: [
    "Rajesh & Meera Sharma",
    "Vikram & Kavita Verma",
    "Rohan, Priya & Entire Family",
  ],
  couplePhoto: "samples/couple-sample.png",
  groomPhoto: "samples/groom-sample.png",
  bridePhoto: "samples/bride-sample.png",
  crestImage: "indian/ganesha-mandala.png",
  musicTrack: "music/royal-shehnai.m4a",
  accentColor: "#d4a843",
  secondaryColor: "#7a1421",
};

export const DEFAULT_NIKAH_PROPS: InvitationProps = {
  templateId: "nikah-royal-crescent",
  auspiciousHeader: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
  invocationShloka: "In the Name of Allah, the Most Gracious, the Most Merciful.\nAnd He created you in pairs with love and tranquillity.",
  openingSubtitle: "With the Blessings of Almighty Allah",
  hostLine: "Mrs. Farida & Mr. Tariq Siddiqui cordially invite you to grace the sacred Nikah ceremony of",
  groomName: "Zayd",
  groomTitle: "Janab",
  groomParents: "S/o Mrs. Farida & Mr. Tariq Siddiqui",
  brideName: "Amina",
  brideTitle: "Mohtarma",
  brideParents: "D/o Mrs. Shabana & Mr. Nadeem Qureshi",
  joinWord: "&",
  monogram: "ZA",
  weddingDate: "18 December 2026",
  weddingDay: "Friday",
  weddingTime: "07:30 PM Onwards",
  primaryVenue: "Noor Mahal Bagh & Pavilion",
  primaryCity: "Lucknow, Uttar Pradesh",
  functions: [
    {
      id: "mehndi-dholki",
      name: "Mehendi & Dholki Evening",
      subtitle: "Henna, Songs & Festivities",
      date: "16 December 2026",
      day: "Wednesday",
      time: "05:00 PM Onwards",
      venue: "Siddiqui Lawn",
      city: "Lucknow",
      dressCode: "Emerald & Lime Festive",
      theme: "haldi",
    },
    {
      id: "nikah",
      name: "Nikah Ceremony",
      subtitle: "Sacred Covenant After Maghrib",
      date: "17 December 2026",
      day: "Thursday",
      time: "06:30 PM Promptly",
      venue: "Royal Jama Pavilion",
      city: "Lucknow",
      dressCode: "Ivory & Gold Traditional",
      theme: "mandap",
    },
    {
      id: "walima",
      name: "Dawat-e-Walima",
      subtitle: "Grand Banquet & Blessings",
      date: "18 December 2026",
      day: "Friday",
      time: "07:30 PM Onwards",
      venue: "Noor Mahal Bagh",
      city: "Lucknow, UP",
      dressCode: "Formal Sherwani & Lehenga",
      theme: "starry",
    },
  ],
  closingQuote: "Your presence and heartfelt duas are the greatest gifts as we begin our lifelong journey together.",
  rsvpTitle: "RSVP • Talabgar-e-Dua",
  rsvpNames: [
    "Tariq & Farida Siddiqui",
    "Nadeem & Shabana Qureshi",
    "Aarish, Zoya & Family",
  ],
  couplePhoto: "samples/nikah-couple-sample.png",
  groomPhoto: "samples/groom-sample.png",
  bridePhoto: "samples/bride-sample.png",
  crestImage: "indian/nikah-crescent-crest.png",
  musicTrack: "music/nikah-serenade.m4a",
  accentColor: "#d4af37",
  secondaryColor: "#0c3b2e",
};

export const DEFAULT_CHRISTIAN_PROPS: InvitationProps = {
  templateId: "christian-ivory-vows",
  auspiciousHeader: "I CORINTHIANS 13:4–8",
  invocationShloka: "Love is patient, love is kind.\nTwo hearts united in grace, faith, and eternal devotion.",
  openingSubtitle: "Together with Their Families",
  hostLine: "Mr. Thomas & Mrs. Mary D'Souza joyfully invite you to witness the sacred vows uniting",
  groomName: "Daniel",
  groomTitle: "Mr.",
  groomParents: "S/o Mr. Thomas & Mrs. Mary D'Souza",
  brideName: "Grace",
  brideTitle: "Miss",
  brideParents: "D/o Mr. Joseph & Mrs. Elena Fernandes",
  joinWord: "&",
  monogram: "DG",
  weddingDate: "19 December 2026",
  weddingDay: "Saturday",
  weddingTime: "04:00 PM Onwards",
  primaryVenue: "St. Xavier Cathedral & Garden Manor",
  primaryCity: "Goa, India",
  functions: [
    {
      id: "roce-welcome",
      name: "Welcome Soiree & Toast",
      subtitle: "Acoustic Guitar & Candlelight",
      date: "18 December 2026",
      day: "Friday",
      time: "06:30 PM Onwards",
      venue: "Verandah at Villa Azure",
      city: "Panaji, Goa",
      dressCode: "Linen Cocktail Chic",
      theme: "courtyard",
    },
    {
      id: "matrimony",
      name: "Holy Matrimony",
      subtitle: "Exchange of Vows & Nuptial Mass",
      date: "19 December 2026",
      day: "Saturday",
      time: "04:00 PM Promptly",
      venue: "St. Xavier Cathedral",
      city: "Old Goa",
      dressCode: "Formal Ivory, Sage & Pastel",
      theme: "mandap",
    },
    {
      id: "reception",
      name: "Champagne Dinner & First Dance",
      subtitle: "Ballroom Gala Under the Stars",
      date: "19 December 2026",
      day: "Saturday",
      time: "07:30 PM Onwards",
      venue: "Seaside Glass Manor",
      city: "Goa",
      dressCode: "Black Tie & Evening Gowns",
      theme: "starry",
    },
  ],
  closingQuote: "So they are no longer two, but one flesh. Celebrate love, laughter, and our forever after.",
  rsvpTitle: "RSVP • With Love",
  rsvpNames: [
    "Thomas & Mary D'Souza",
    "Joseph & Elena Fernandes",
    "Nathan, Chloe & Loved Ones",
  ],
  couplePhoto: "samples/chapel-couple-sample.png",
  groomPhoto: "samples/groom-sample.png",
  bridePhoto: "samples/bride-sample.png",
  crestImage: "indian/chapel-cross-crest.png",
  musicTrack: "music/chapel-strings.m4a",
  accentColor: "#c8a45d",
  secondaryColor: "#485947",
};
