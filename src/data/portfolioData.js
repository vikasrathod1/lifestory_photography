// ALL CONTENT LIVES HERE. Replace image() seeds with real photo URLs/imports to use client photographs.
// Placeholder images are random picsum.photos pictures, NOT category-accurate.
export const websiteSettings = {
  brand: "LifeStory_Clicker",
  photographer: "Balasaheb Tupe",
  instagram: "https://www.instagram.com/lifestory_cliker/",
  email: "hello@example.com",
//   whatsapp: "917776974649",
  whatsapp: "919359041543",
  phone: "+91 93590 41543",
};
const image = (seed, w = 900, h = 1200) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const shapes = [
  [900, 1200],
  [900, 700],
  [900, 900],
  [900, 1350],
  [900, 650],
  [900, 1100],
];
const defs = [
  [
    "wedding-photography",
    "Wedding Photography",
    "Rituals, vows and candid moments.",
    [
      "Royal Wedding",
      "Traditional Wedding",
      "Candid Wedding",
      "Destination Wedding",
    ],
  ],
  [
    "pre-wedding-photography",
    "Pre-Wedding Photography",
    "Cinematic portraits before the big day.",
    ["Romantic Pre-Wedding", "Outdoor Pre-Wedding", "Traditional Pre-Wedding"],
  ],
  [
    "engagement-photography",
    "Engagement Photography",
    "Ring ceremonies and first celebrations.",
    ["Ring Ceremony", "Engagement Celebration", "Intimate Engagement"],
  ],
  [
    "couple-photography",
    "Couple Photography",
    "Quiet, honest portraits of two people.",
    ["Sunset Couple", "City Couple", "Candid Couple"],
  ],
  [
    "birthday-photography",
    "Birthday Photography",
    "Decorations, cakes and happy chaos.",
    ["First Birthday", "Kids Birthday", "Birthday Celebration"],
  ],
  [
    "maternity-photography",
    "Maternity Photography",
    "Gentle portraits of the wait.",
    ["Studio Maternity", "Outdoor Maternity"],
  ],
  [
    "baby-photography",
    "Baby Photography",
    "Newborn and baby milestones.",
    ["Newborn Session", "Baby Milestones"],
  ],
  [
    "family-photography",
    "Family Photography",
    "Portraits and candid family moments.",
    ["Family Portraits", "Candid Family Day"],
  ],
  [
    "portrait-photography",
    "Portrait Photography",
    "Individual portraits with character.",
    ["Studio Portraits", "Natural Light Portraits"],
  ],
  [
    "event-photography",
    "Event Photography",
    "Ceremonies and celebrations, covered.",
    ["Corporate Event", "Celebration Night"],
  ],
  [
    "other-photography",
    "Other Photography",
    "Creative collections beyond the usual.",
    ["Creative Collection", "Travel Stories"],
  ],
];
export const albums = defs.flatMap(([cid, , , names]) =>
  names.map((title) => {
    const slug = slugify(title);
    return {
      id: slug,
      slug,
      title,
      categoryId: cid,
      description: `Sample description for ${title}. Edit this text in portfolioData.js.`,
      coverImage: image(`${slug}-cover`, 1200, 900),
      photographs: Array.from({ length: 10 }, (_, n) => ({
        id: `${slug}-${n + 1}`,
        image: image(`${slug}-${n}`, ...shapes[n % shapes.length]),
        alt: `${title}, photograph ${n + 1}`,
        caption: "",
      })),
    };
  }),
);
export const categories = defs.map(([id, title, description]) => ({
  id,
  slug: id,
  title,
  description,
  coverImage: image(`${id}-hero`, 1000, 1300),
  albumCount: albums.filter((a) => a.categoryId === id).length,
}));
export const getCategory = (s) => categories.find((c) => c.slug === s);
export const getAlbum = (s) => albums.find((a) => a.slug === s);
export const albumsOf = (cid) => albums.filter((a) => a.categoryId === cid);
export const testimonials = [
  {
    name: "Client name",
    text: "Sample testimonial. Replace with a real client quote.",
  },
];
export const instagramImages = Array.from({ length: 6 }, (_, i) =>
  image(`insta-${i}`, 700, 700),
);
export const whatsappLink = (
  msg = "Hi, I would like to book a photography session.",
) =>
  `https://wa.me/${websiteSettings.whatsapp}?text=${encodeURIComponent(msg)}`;
