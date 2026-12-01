export interface NavItem {
  label: string;
  href: string;
}

export interface VideoReference {
  id: string;
  title: string;
  category: string;
  description: string;
  watchUrl: string;
  embedUrl: string;
  verificationNote: string;
}

export interface ContentCategory {
  slug: string;
  title: string;
  description: string;
}

export const CHURCH_INFO = {
  name: "Alive Forever Worship Center",
  publicListingName: "Alive Forever Church",
  category: "Christian Place of Worship",
  city: "Vijayawada",
  state: "Andhra Pradesh",
  country: "India",
  addressLines: [
    "First Floor, Yah Elegance",
    "Door No. 53-4-46/1, opposite RP Towers",
    "Christurajupuram, Vijayawada",
    "Andhra Pradesh 520008, India",
  ],
  fullAddress:
    "First Floor, Yah Elegance, Door No. 53-4-46/1, opposite RP Towers, Christurajupuram, Vijayawada, Andhra Pradesh 520008, India",
  phoneDisplay: "+91 81068 04500",
  phoneHref: "tel:+918106804500",
  mapsSearchQuery:
    "Alive Forever Church, Yah Elegance, Christurajupuram, Vijayawada",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Alive+Forever+Church,+Yah+Elegance,+Christurajupuram,+Vijayawada",
  publicListingHours: [
    { days: "Monday, Tuesday, Thursday – Sunday", hours: "08:00 – 20:00" },
    { days: "Wednesday", hours: "08:00 – 22:00" },
  ],
  listingNotes: {
    hoursNote:
      "Hours shown reflect the public business listing snapshot and are awaiting final confirmation of worship service timings from the church.",
    addressNote:
      "Located on the First Floor of Yah Elegance, opposite RP Towers in Christurajupuram. Please confirm entrance details or call ahead before your first visit.",
    channelNote:
      "Only the client-supplied worship service video is linked here. Full YouTube channel links and playlists will be added once the official channel URL is confirmed.",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Ministries", href: "/ministries" },
  { label: "Worship Services", href: "/worship-services" },
  { label: "Sermons", href: "/sermons" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const FEATURED_VIDEO: VideoReference = {
  id: "U-uokD2icWk",
  title: "Worship Service Video",
  category: "Worship Sessions",
  description:
    "Client-supplied worship service video for Alive Forever Worship Center. Watch directly on this page or open it on YouTube.",
  watchUrl: "https://www.youtube.com/watch?v=U-uokD2icWk",
  embedUrl: "https://www.youtube-nocookie.com/embed/U-uokD2icWk?rel=0",
  verificationNote:
    "Verified video reference supplied by the church. Additional sermons and playlists will appear after channel confirmation.",
};

export const MEDIA_CATEGORIES: ContentCategory[] = [
  {
    slug: "sermons",
    title: "Sermons",
    description:
      "Sunday and midweek messages curated for spiritual growth and reflection.",
  },
  {
    slug: "worship-sessions",
    title: "Worship Sessions",
    description:
      "Congregational praise and worship recordings from the church gathering.",
  },
  {
    slug: "prayer",
    title: "Prayer",
    description:
      "Prayer gatherings and devotional encouragement shared by the church.",
  },
  {
    slug: "events",
    title: "Events",
    description:
      "Highlights and announcements from special services and church programmes.",
  },
  {
    slug: "testimonies",
    title: "Testimonies",
    description:
      "Approved stories of faith and community shared with permission.",
  },
  {
    slug: "announcements",
    title: "Announcements",
    description:
      "Timely church updates, schedule notices, and community reminders.",
  },
];

export const ABOUT_SECTIONS_PENDING = [
  {
    title: "Church Story & Heritage",
    summary:
      "Our local congregation in Christurajupuram, Vijayawada gathers in a peaceful, welcoming environment. The official church history is being prepared with church leadership.",
  },
  {
    title: "Mission & Vision",
    summary:
      "Reserved for the church-approved mission and vision statement so every word accurately reflects Alive Forever Worship Center.",
  },
  {
    title: "Beliefs & Statement of Faith",
    summary:
      "Reserved for confirmed doctrinal statements and foundational scriptures supplied by church leadership.",
  },
  {
    title: "Pastoral Leadership & Team",
    summary:
      "Pastor and ministry leader introductions with approved biographies and portraits will be published upon confirmation.",
  },
] as const;

export const MINISTRY_PLACEHOLDERS = [
  {
    title: "Sunday & Midweek Worship",
    status: "Awaiting confirmed ministry details",
    description:
      "Music, praise, and congregational worship coordination details will be added once confirmed by the church.",
  },
  {
    title: "Prayer & Intercession",
    status: "Awaiting confirmed ministry details",
    description:
      "Information on prayer meetings, prayer request support, and fellowship times will be published after confirmation.",
  },
  {
    title: "Youth, Families & Community Care",
    status: "Awaiting confirmed ministry details",
    description:
      "Details for youth, children, and local outreach programmes will appear here with church-approved descriptions and photos.",
  },
] as const;
