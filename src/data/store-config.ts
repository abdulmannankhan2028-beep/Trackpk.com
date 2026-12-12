export const STORE_CONFIG = {
  brandName: "TRACKPK",
  currency: "PKR",
  // Orders and contact. Store contact details.
  whatsappBusinessNumber: "03218122582",
  phone: "03218122582",
  email: "Vinebranner111@gmail.com",
  address: "Hashim Center, AA Block, Sector D, Bahria Town, Lahore",
  facebookUrl: "https://www.facebook.com/",
  instagramUrl: "https://www.instagram.com/",
} as const;

// wa.me needs the international form: 0321… becomes 92321…
export const whatsappUrl = () =>
  `https://wa.me/${STORE_CONFIG.whatsappBusinessNumber.replace(/\D/g, "").replace(/^0/, "92")}`;
