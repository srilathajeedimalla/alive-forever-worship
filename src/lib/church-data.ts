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
}

export interface ContentCategory {
  slug: string;
  title: string;
  description: string;
}

export const CHURCH_INFO = {
  name: "Alive Forever Worship Center",
  publicListingName: "Alive Forever Church",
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
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Alive+Forever+Church,+Yah+Elegance,+Christurajupuram,+Vijayawada",
  publicListingHours: [
    { days: "Monday, Tuesday, Thursday – Sunday", hours: "08:00 – 20:00" },
    { days: "Wednesday", hours: "08:00 – 22:00" },
  ],
  listingNotes: {
    hoursNote:
      "Hours reflect the public listing snapshot. Please call +91 81068 04500 to confirm Sunday and midweek service start times.",
    addressNote:
      "Meet us on the First Floor of Yah Elegance, opposite RP Towers in Christurajupuram, Vijayawada.",
    channelNote:
      "Featured worship video supplied directly by Alive Forever Worship Center. Full channel playlists will appear once the official channel link is confirmed.",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Worship", href: "/worship-services" },
  { label: "Sermons", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const FEATURED_VIDEO: VideoReference = {
  id: "U-uokD2icWk",
  title: "Alive Forever Worship Service",
  category: "Worship Sessions",
  description:
    "Join in praise and worship with Alive Forever Worship Center in Vijayawada. Watch right here or open directly on YouTube.",
  watchUrl: "https://www.youtube.com/watch?v=U-uokD2icWk",
  embedUrl: "https://www.youtube-nocookie.com/embed/U-uokD2icWk?rel=0",
};

export const MEDIA_CATEGORIES: ContentCategory[] = [
  {
    slug: "sermons",
    title: "Sermons",
    description:
      "Scripture-centered Sunday and midweek messages for reflection and growth.",
  },
  {
    slug: "worship-sessions",
    title: "Worship Sessions",
    description:
      "Congregational praise and heartfelt worship from our gatherings.",
  },
  {
    slug: "prayer",
    title: "Prayer",
    description:
      "Moments of intercession, devotion, and prayer encouragement.",
  },
  {
    slug: "events",
    title: "Events",
    description:
      "Highlights from seasonal gatherings and church-wide services.",
  },
  {
    slug: "testimonies",
    title: "Testimonies",
    description:
      "Stories of faith and answered prayer shared with congregation permission.",
  },
  {
    slug: "announcements",
    title: "Announcements",
    description:
      "Weekly updates, service reminders, and community notices.",
  },
];

export const CHURCH_PILLARS = [
  {
    step: "01",
    title: "Worship & Praise",
    summary:
      "Gathering in Christurajupuram with a calm, reverent atmosphere centered on worship and fellowship.",
    href: "/worship-services",
    cta: "Service Hours & Visit Guide",
  },
  {
    step: "02",
    title: "Prayer & Fellowship",
    summary:
      "Dedicated spaces for prayer support, encouragement, and connecting with our church family.",
    href: "/ministries",
    cta: "Explore Ministries",
  },
  {
    step: "03",
    title: "Messages & Media",
    summary:
      "Watch our featured worship session online and revisit upcoming sermons and testimonies.",
    href: "/sermons",
    cta: "Watch Worship Media",
  },
  {
    step: "04",
    title: "Events & Community",
    summary:
      "Stay connected with upcoming gatherings, special services, and moments from church life.",
    href: "/events",
    cta: "View Events",
  },
] as const;

export const ABOUT_CHAPTERS = [
  {
    label: "Our Congregation",
    title: "A Welcoming Church Home in Christurajupuram",
    body: "Alive Forever Worship Center (publicly listed as Alive Forever Church) serves families, youth, and visitors in Vijayawada from our gathering space on the First Floor of Yah Elegance, opposite RP Towers.",
  },
  {
    label: "Our Mission & Vision",
    title: "Guided by Faith & Community",
    body: "Our official mission, vision, and statement of faith are being prepared directly with pastoral leadership so every word reflects the heart of our church.",
  },
  {
    label: "Pastoral Leadership",
    title: "Shepherding With Care",
    body: "Leadership introductions and ministry team profiles approved by the church will be shared here alongside upcoming community updates.",
  },
] as const;

export const MINISTRY_AREAS = [
  {
    id: "worship",
    title: "Worship & Music Ministry",
    summary:
      "Leading congregational praise and cultivating a reverent, welcoming atmosphere during church gatherings.",
    detail:
      "Ministry schedules and team contact details are shared directly when you connect with us.",
  },
  {
    id: "prayer",
    title: "Prayer & Intercession",
    summary:
      "Standing together in prayer for families, our neighborhood in Vijayawada, and personal prayer requests.",
    detail:
      "You can submit a prayer request anytime through our Contact & Visit page.",
  },
  {
    id: "youth-family",
    title: "Youth, Families & Community Care",
    summary:
      "Building genuine fellowship across generations and supporting newcomers visiting Alive Forever Worship Center.",
    detail:
      "Confirmed gathering timings for youth and family programmes will be published by church leadership.",
  },
] as const;
