/**
 * SINGLE SOURCE OF TRUTH FOR THIS INVITATION.
 */

const storyOne = "https://media.invitestory.in/rajwada-royale-alt/src/assets/story-1.jpg";
const storyTwo = "https://media.invitestory.in/rajwada-royale-alt/src/assets/story-2.jpg";
const storyThree = "https://media.invitestory.in/rajwada-royale-alt/src/assets/story-3.jpg";
const galleryOne = "https://media.invitestory.in/rajwada-royale-alt/src/assets/gallery-1.jpg";
const galleryTwo = "https://media.invitestory.in/rajwada-royale-alt/src/assets/gallery-2.jpg";
const galleryThree = "https://media.invitestory.in/rajwada-royale-alt/src/assets/gallery-3.jpg";
const galleryFour = "https://media.invitestory.in/rajwada-royale-alt/src/assets/gallery-4.jpg";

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
    startsAt: "2027-01-16T16:00:00+05:30",
    durationMinutes: 180,
    dateLabel: "Saturday, 16 January 2027",
    timeLabel: "4:00 PM onwards",
  },

  families: {
    groomSide: {
      parents: "Mr. & Mrs. Bhatia",
      line: "request the pleasure of your company to celebrate the wedding of their beloved son",
    },
    brideSide: {
      parents: "Mr. & Mrs. Kieu",
      line: "together with the family of their beloved daughter",
    },
  },

  invitationNote:
    "Hello baccha party! With the love and blessings of our families, we invite you to share in the joy and celebrations of our wedding. Your presence, laughter, and warm blessings mean the world to us as we begin this beautiful new journey together.",

  story: [
    {
      year: "2022",
      title: "When Two Worlds Met",
      text: "From across cultures and borders, one conversation turned into an inseparable friendship.",
      image: storyOne,
    },
    {
      year: "2024",
      title: "Falling in Love",
      text: "Countless shared laughs, travels, and unforgettable memories made it crystal clear.",
      image: storyTwo,
    },
    {
      year: "2026",
      title: "The Yes & Forever",
      text: "Surrounded by loved ones, a promise made for a lifetime of love and togetherness.",
      image: storyThree,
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
      key: "wedding",
      name: "Baraat & Phere",
      startsAt: "2027-01-16T16:00:00+05:30",
      durationMinutes: 180,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Traditional Royal Formals",
      dressCodeColor: "#C9A84C",
      note: "4:00 PM onwards · The grand Baraat procession followed by sacred wedding pheras.",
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
    { src: "/couple.jpg", alt: "Sahil Bhatia & Linh Kieu" },
    { src: galleryOne, alt: "Mehndi night with henna and marigolds" },
    { src: galleryTwo, alt: "Cocktail and dance floor celebration" },
    { src: galleryThree, alt: "Decorated wedding mandap at golden hour" },
    { src: galleryFour, alt: "Baraat procession with dhol players" },
  ],

  closing: {
    blessing: "Two souls, two cultures, and a lifetime of shared dreams starting with you in the room.",
    signOff: "With warm hearts and gratitude,",
  },

  contacts: [
    { name: "Sahil Bhatia (Groom)", phone: "+919876543210" },
    { name: "Linh Kieu (Bride)", phone: "+919812345678" },
  ],
} as const;

export type Invitation = typeof invitation;
