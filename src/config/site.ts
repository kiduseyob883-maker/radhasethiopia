// Site-wide configuration. Edit phone numbers, social links, etc. here.
export const siteConfig = {
  name: "Radha's Indian Restaurant & Bar",
  shortName: "Radha's",
  tagline: "Authentic Indian Cuisine & Premium Dining Experience",
  description:
    "Traditional Indian flavors, exceptional hospitality, and unforgettable moments at Bole Japan, Addis Ababa.",
  // Phone & WhatsApp — change this number to update everywhere on the site.
  phoneDisplay: "+251 97 433 4455",
  phoneDisplay2: "+251 97 433 3444",
  phoneTel: "+251974334455",
  phoneTel2: "+251974333444",
  whatsappNumber: "251974334455", // E.164 without '+' for wa.me links
  email: "radhasindianrestaurant@gmail.com",
  address: "Bole Japan, Addis Ababa, Ethiopia",
  mapsUrl:
    "https://www.google.com/maps/place/Radha's+Indian+Restaurant+and+Bar/data=!4m2!3m1!1s0x0:0x30e9fb05aa0b0f57",
  mapsEmbed:
    "https://www.google.com/maps?q=Radha's+Indian+Restaurant+and+Bar+Bole+Japan+Addis+Ababa&output=embed",
  hours: [
    { day: "Monday", time: "9:00 AM – 11:00 PM" },
    { day: "Tuesday", time: "9:00 AM – 11:00 PM" },
    { day: "Wednesday", time: "9:00 AM – 11:00 PM" },
    { day: "Thursday", time: "9:00 AM – 11:00 PM" },
    { day: "Friday", time: "9:00 AM – 11:00 PM" },
    { day: "Saturday", time: "9:00 AM – 11:00 PM" },
    { day: "Sunday", time: "9:00 AM – 11:00 PM" },
  ],
  social: {
    facebook: "https://www.facebook.com/people/Radhas-indian-restaurant-and-bar/",
    instagram: "https://www.instagram.com/radhasres2025/",
    tiktok: "https://www.tiktok.com/@radhasrestaurant",
  },
};

export const buildWhatsAppLink = (message: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
