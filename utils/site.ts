/* Single source for Holly's details. Anything marked TODO is a placeholder
   until the real content is supplied; empty contact fields are not rendered. */

export const site = {
  name: "Holly MUA",
  role: "Makeup Artist",
  description: "Holly MUA, makeup artist.",
  bookingUrl: "/contact",
  copyright: "Copyright © 2027 Holly MUA",
  editorNote: "Website made by Casey",
};

export const navLinks = [
  // TODO: point at /services once the service pages exist
  { label: "Services", href: "/#services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// End of the landing page, one entry per line
export const footer = {
  heading: ["Let's create", "your look."], // TODO: confirm wording
};

export const contact = {
  addressLines: [] as string[], // TODO: e.g. ["City", "Province", "Canada"]
  email: "", // TODO
  instagramUrl: "", // TODO
};

/* `focus` is the part of the photo to keep in view when its frame crops it, as
   a CSS object-position. Without it the top is kept. */
export interface Photo {
  src: string;
  focus?: string;
}

// Top slideshow, shown in this order
export const philosophyImages: Photo[] = [
  { src: "/photos/holly/bridal/bridal-01.jpg", focus: "50% 17%" },
  { src: "/photos/holly/editorial/editorial-02.jpg", focus: "50% 40%" },
  { src: "/photos/holly/fashion/fashion-01.jpg", focus: "50% 6%" },
];


export const passions = 
[
  "Bridal ",
  "Editorial ",
  "Fashion "
];
// TODO: replace with Holly's own bio
export const bio = {
  intro: "[Placeholder] A one-line introduction to Holly goes here.",
  paragraphs: [
    "[Placeholder] Holly's background, training and approach to makeup.",
    "[Placeholder] Where Holly is based and the kind of bookings taken on.",
  ],
};

// TODO: template text, replace with Holly's own
export const aboutMe = {
  title: "About Me",
  intro: "Hi everyone, my name is Holly, and I'm a certified makeup artist based in Vancouver, BC.",
  paragraphs: [
    "I create bridal, editorial and fashion looks for my clients. Whether it's a wedding morning or a day on set, I want you to feel confident and completely like yourself.",
    "Every face is different, so I start by getting to know you: your features, your style and the look you have in mind. From there, we build something that suits you.",
    "You can see some of my work below.",
  ],
  images: [
    { src: "/photos/holly/profile/profile-01.jpg" },
    { src: "/photos/holly/behind-the-scenes/behind-the-scenes-02.jpg" },
    { src: "/photos/holly/behind-the-scenes/behind-the-scenes-01.jpg" },
  ] as Photo[],
};

export interface Service {
  title: string;
  blurb: string;
  image: string;
}

// TODO: replace the template descriptions
export const services: Service[] = [
  {
    title: "Bridal",
    blurb:
      "Soft, long-lasting makeup for your wedding day, designed around your dress, your features and your style.",
    image: "/photos/holly/bridal/bridal-02.jpg",
  },
  {
    title: "Editorial",
    blurb:
      "Creative looks for photoshoots, magazines and campaigns, shaped to suit the story and the lighting.",
    image: "/photos/holly/editorial/editorial-01.jpg",
  },
  {
    title: "Fashion",
    blurb:
      "Bold, polished makeup for runways, lookbooks and brand shoots, made to work with every outfit.",
    image: "/photos/holly/fashion/fashion-04.jpg",
  },
];

// Moving band on the landing page, in this order
export const pastEvents = [
  { name: "Vancouver Fashion Week", years: "2022 – 2025" },
  { name: "Gala International", years: "2022 – 2023" },
  { name: "Kids Model Competition", years: "2022 – 2023" },
  { name: "Bridal Fashion Week", years: "2023" },
  { name: "Diabetes Canada Pump Couture", years: "2024 – 2026" },
  { name: "Dragons Runway", years: "2024" },
  { name: "Vancouver Kids Fashion Week", years: "2025" },
  { name: "Phoenix Dance", years: "2025" },
  { name: "I&E Fashion Show", years: "2025" },
  { name: "Angel's Within Us Concert", years: "2025" },
];

/* Instagram section. The photos are shown until a live feed is connected, or if
   it fails; see components/ui/InstagramFeed.tsx */
export const instagram = {
  handle: "holly.n.mua",
  url: "https://www.instagram.com/holly.n.mua/",
  // From the Elfsight embed code, the part after "elfsight-app-". Empty = photos only
  elfsightAppId: "432f3b39-e848-4839-bdc5-ecd3d8f544ae",
  fallbackPhotos: [
    { src: "/photos/holly/bridal/bridal-05.jpg", alt: "Bridal makeup by Holly" },
    { src: "/photos/holly/portrait/portrait-01.jpg", alt: "Portrait makeup by Holly" },
    { src: "/photos/holly/editorial/editorial-05.jpg", alt: "Editorial makeup by Holly" },
    { src: "/photos/holly/portrait/portrait-02.jpg", alt: "Black and white portrait, makeup by Holly" },
  ],
};
