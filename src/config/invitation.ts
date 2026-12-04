/**
 * SINGLE SOURCE OF TRUTH FOR THIS INVITATION.
 */

import storyOne from "@/assets/story-1.jpg";
import story2024 from "@/assets/story-2024.jpg";
import story2025 from "@/assets/story-2025.jpg";
import storyTwo from "@/assets/story-2.jpg";
import storyThree from "@/assets/story-3.jpg";
import galleryOne from "@/assets/gallery-1.jpg";
import galleryTwo from "@/assets/gallery-2.jpg";
import galleryHaldi from "@/assets/gallery-haldi.jpg";
import galleryFour from "@/assets/gallery-4.jpg";
import galleryPhere from "@/assets/gallery-phere.jpg";
import galleryDinner from "@/assets/gallery-dinner.jpg";

export type InviteEvent = {
  key: string;
  name: string;
  /** ISO 8601 with timezone offset */
  startsAt: string;
  /** duration in minutes, used for calendar entries */
  durationMinutes: number;
  venue: string;
  address: string;
  dressCode: string;
  /** any CSS colour token or hex used only as a small dress-code dot */
  dressCodeColor: string;
  note?: string;
};

export const invitation = {
  couple: {
    groom: "Sahil Bhatia",
    bride: "Linh Kieu",
    monogram: "S & L",
    hashtag: "#SahilWedsLinh",
  },

  /** The main muhurat — powers the countdown and the primary calendar button */
  mainEvent: {
    title: "Sahil & Linh — Wedding Ceremony (Baraat & Phere)",
    startsAt: "2027-01-16T15:00:00+05:30",
    durationMinutes: 240,
    dateLabel: "Saturday, 16 January 2027",
    timeLabel: "3:00 PM onwards",
  },

  families: {
    groomSide: {
      parents: "Mr Anil and Poonam Bhatia",
      line: "request the pleasure of your company to celebrate the wedding of their beloved son",
    },
    brideSide: {
      parents: "Mrs. Ngoc Tran",
      line: "together with the family of their beloved daughter",
    },
  },

  invitationNote:
    "Two days of laughter, love, and celebration await. Come ready to dance, feast, and make memories with us! Your presence and warm blessings would mean the world to us as we begin this beautiful new journey together.",

  story: [
    {
      year: "2020",
      title: "When Two Worlds Met",
      text: "From across cultures and borders, one Project Management team assignment turned into an inseparable friendship.",
      image: storyOne,
      imagePosition: "50% 8%",
    },
    {
      year: "2024",
      title: "First Visit to India",
      text: "Linh's first visit to India. Diwali that year was more explosive and memorable for the entire family.",
      image: story2024,
      imagePosition: "50% 15%",
    },
    {
      year: "2025",
      title: "First Visit to Vietnam",
      text: "Sahil's first visit to Vietnam. Had the best time with her entire family and celebrated her brother's wedding.",
      image: story2025,
      imagePosition: "50% 45%",
    },
    {
      year: "2026",
      title: "The Yes & Forever",
      text: "A ring, joyful tears and promise made for a lifetime of love and togetherness.",
      image: storyTwo,
      imagePosition: "50% 35%",
    },
    {
      year: "2026",
      title: "Roka",
      text: "Two families, one house full of blessings, and enough sweets to feed the entire street.",
      image: storyThree,
      imagePosition: "50% 25%",
    },
  ],

  events: [
    {
      key: "mehndi",
      name: "Mehndi Ceremony",
      startsAt: "2027-01-15T15:00:00+05:30",
      durationMinutes: 120,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Festive & Vibrant",
      dressCodeColor: "#10B981",
      note: "3:00 PM to 5:00 PM · An afternoon of henna, folk music, and vibrant celebrations.",
    },
    {
      key: "cocktail",
      name: "Cocktail Ceremony",
      startsAt: "2027-01-15T19:00:00+05:30",
      durationMinutes: 240,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Glamorous Evening / Western Formals",
      dressCodeColor: "#6366F1",
      note: "7:00 PM onwards · Music, dance, drinks, and unforgettable moments together.",
    },
    {
      key: "haldi",
      name: "Haldi Ceremony",
      startsAt: "2027-01-16T10:30:00+05:30",
      durationMinutes: 150,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Shades of Yellow & Sunshine",
      dressCodeColor: "#F59E0B",
      note: "10:30 AM onwards · A splash of turmeric, joyful vibes, and warm blessings.",
    },
    {
      key: "baraat",
      name: "Baraat",
      startsAt: "2027-01-16T15:00:00+05:30",
      durationMinutes: 60,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Traditional Royal Formals",
      dressCodeColor: "#C9A84C",
      note: "3:00 PM onwards · The grand Baraat procession with dhol, music, and joyous dancing.",
    },
    {
      key: "phere",
      name: "Phere",
      startsAt: "2027-01-16T16:00:00+05:30",
      durationMinutes: 150,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Traditional Royal Formals",
      dressCodeColor: "#991B1B",
      note: "4:00 PM onwards · Sacred wedding pheras around the holy fire under the mandap.",
    },
    {
      key: "dinner",
      name: "Dinner Celebration",
      startsAt: "2027-01-16T19:00:00+05:30",
      durationMinutes: 210,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Celebratory Elegant",
      dressCodeColor: "#7B1E2B",
      note: "7:00 PM onwards · A celebratory grand dinner to feast and rejoice with loved ones.",
    },
  ] satisfies InviteEvent[],

  venue: {
    name: "Club Florence",
    address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram, Ghata, Haryana 122011, India",
    lat: 28.4272,
    lng: 77.0984,
    mapLink: "https://share.google/Euf1IeNZhsN3zTcJP",
    directionsNote: "Valet parking available at the venue. Located near Golf Course Extension Road in Sector 56.",
  },

  gallery: [
    {
      src: galleryOne,
      alt: "Mehndi ceremony with henna and marigolds",
      eventKey: "mehndi",
      objectPosition: "50% 25%",
    },
    {
      src: galleryTwo,
      alt: "Cocktail and dance floor celebration with dhol",
      eventKey: "cocktail",
      objectPosition: "50% 50%",
    },
    {
      src: galleryHaldi,
      alt: "Haldi ceremony with Sahil and Linh in yellow attire",
      eventKey: "haldi",
      objectPosition: "50% 25%",
    },
    {
      src: galleryFour,
      alt: "Baraat procession with dhol players",
      eventKey: "baraat",
      objectPosition: "50% 25%",
    },
    {
      src: galleryPhere,
      alt: "Sahil and Linh taking sacred Phere under the mandap",
      eventKey: "phere",
      objectPosition: "50% 28%",
    },
    {
      src: galleryDinner,
      alt: "Candlelit wedding dinner celebration",
      eventKey: "dinner",
      objectPosition: "50% 35%",
    },
  ],

  closing: {
    blessing: "Two souls, two cultures, and a lifetime of shared dreams beginning with your presence.",
    signOff: "With warm hearts and gratitude,",
  },

  contacts: [],
} as const;

export type Invitation = typeof invitation;
