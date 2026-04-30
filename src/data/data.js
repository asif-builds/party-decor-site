//-------------- hero images-----------//
import hero1 from "../assets/hero1.png";
import hero2 from "../assets/hero2.webp";
import hero3 from "../assets/hero3.png";
import hero4 from "../assets/hero4.png";

//-------------- other images------------//
import pkg1 from "../assets/pkg1.webp";
import pkg2 from "../assets/pkg2.webp";
import pkg3 from "../assets/pkg3.webp";
import pkg4 from "../assets/pkg4.webp";

//-------------- hero data------------//

export const slides = [
  {
    image: hero1,
    title: "Make Every Birthday Special",
    subtitle: "Beautiful balloon setups for unforgettable moments",
    cta: "Book Birthday Decor",
    slug: "birthday-services", // ✅
  },
  {
    image: hero2,
    title: "Romantic Surprise Setup",
    subtitle: "Perfect decoration for your special someone",
    cta: "Plan a Surprise",
    slug: "anniversary-decor", // ✅
  },
  {
    image: hero3,
    title: "Fun Kids Theme Parties",
    subtitle: "Creative themes your kids will love",
    cta: "Explore Themes",
    slug: "kids-theme", // ✅
  },
  {
    image: hero4,
    title: "Premium Event Decoration",
    subtitle: "Luxury setups for weddings & special events",
    cta: "Get Custom Quote",
    slug: "house-warming", // ✅ (or room-decor if you prefer)
  },
];

//-------------- categories section data------------//

export const categories = [
  {
    id: 1,
    name: "Birthday Services",
    slug: "birthday-services",
    type: "birthday",
    image: pkg1,
  },
  {
    id: 2,
    name: "Balloon Decorations",
    slug: "balloon-decorations",
    type: "balloon",
    image: pkg2,
  },
  {
    id: 3,
    name: "Kids Theme",
    slug: "kids-theme",
    type: "kids",
    image: pkg3,
  },
  {
    id: 4,
    name: "Anniversary",
    slug: "anniversary-decor",
    type: "anniversary",
    image: pkg4,
  },
  {
    id: 5,
    name: "Room Decoration",
    slug: "room-decor",
    type: "room",
    image: pkg2,
  },
  {
    id: 6,
    name: "House Warming",
    slug: "house-warming",
    type: "house",
    image: pkg3,
  },
  {
    id: 7,
    name: "Baby Shower",
    slug: "baby-shower",
    type: "baby",
    image: pkg4,
  },
];

//-------------- Birthday Services data------------//

export const birthdayPackages = [
  {
    id: "birthday-1",
    name: "Basic Birthday Setup",
    image: pkg1,
    price: 1999,
    originalPrice: 2499,
    discount: 20,
  },
  {
    id: "birthday-2",
    name: "Premium Birthday Decor",
    image: pkg2,
    price: 3499,
    originalPrice: 4499,
    discount: 22,
  },
  {
    id: "birthday-3",
    name: "Kids Theme Party",
    image: pkg3,
    price: 4999,
    originalPrice: 5999,
    discount: 17,
  },
  {
    id: "birthday-4",
    name: "Luxury Birthday Experience",
    image: pkg4,
    price: 7999,
    originalPrice: 9999,
    discount: 20,
  },
  {
    id: "birthday-4",
    name: "Luxury Birthday Experience",
    image: pkg4,
    price: 7999,
    originalPrice: 9999,
    discount: 20,
  },
  {
    id: "birthday-4",
    name: "Luxury Birthday Experience",
    image: pkg4,
    price: 7999,
    originalPrice: 9999,
    discount: 20,
  },
];

//-------------- Balloon Decorations data------------//

export const balloonPackages = [
  {
    id: "balloon-1",
    name: "Simple Balloon Decor",
    image: pkg1,
    price: 999,
    originalPrice: 1299,
    discount: 23,
  },
  {
    id: "balloon-2",
    name: "Ring Decoration Setup",
    image: pkg2,
    price: 1999,
    originalPrice: 2499,
    discount: 20,
  },
  {
    id: "balloon-3",
    name: "Balloon Arch + Backdrop",
    image: pkg3,
    price: 2999,
    originalPrice: 3799,
    discount: 21,
  },
  {
    id: "balloon-4",
    name: "Full Balloon Theme Setup",
    image: pkg4,
    price: 4499,
    originalPrice: 5499,
    discount: 18,
  },
  {
    id: "balloon-4",
    name: "Full Balloon Theme Setup",
    image: pkg4,
    price: 4499,
    originalPrice: 5499,
    discount: 18,
  },
  {
    id: "balloon-4",
    name: "Full Balloon Theme Setup",
    image: pkg4,
    price: 4499,
    originalPrice: 5499,
    discount: 18,
  },
];

//-------------- kids Packages data------------//

export const kidsPackages = [
  {
    id: "kids-1",
    name: "Cartoon Theme Setup",
    image: pkg3,
    price: 4999,
    originalPrice: 5999,
    discount: 17,
  },
  {
    id: "kids-2",
    name: "Superhero Theme",
    image: pkg2,
    price: 5499,
    originalPrice: 6499,
    discount: 15,
  },
  {
    id: "kids-3",
    name: "Princess Theme",
    image: pkg4,
    price: 5999,
    originalPrice: 7499,
    discount: 20,
  },
  {
    id: "kids-3",
    name: "Princess Theme",
    image: pkg4,
    price: 5999,
    originalPrice: 7499,
    discount: 20,
  },
  {
    id: "kids-3",
    name: "Princess Theme",
    image: pkg4,
    price: 5999,
    originalPrice: 7499,
    discount: 20,
  },
  {
    id: "kids-3",
    name: "Princess Theme",
    image: pkg4,
    price: 5999,
    originalPrice: 7499,
    discount: 20,
  },
];

//-------------- anniversary Packages data------------//

export const anniversaryPackages = [
  {
    id: "anniversary-1",
    name: "Romantic Room Setup",
    image: pkg1,
    price: 2999,
    originalPrice: 3999,
    discount: 25,
  },

  {
    id: "anniversary-2",
    name: "Candle Light Decor",
    image: pkg2,
    price: 3499,
    originalPrice: 4499,
    discount: 22,
  },
  {
    id: "anniversary-3",
    name: "Luxury Anniversary Setup",
    image: pkg3,
    price: 6999,
    originalPrice: 8999,
    discount: 20,
  },
  {
    id: "anniversary-3",
    name: "Luxury Anniversary Setup",
    image: pkg3,
    price: 6999,
    originalPrice: 8999,
    discount: 20,
  },
  {
    id: "anniversary-3",
    name: "Luxury Anniversary Setup",
    image: pkg3,
    price: 6999,
    originalPrice: 8999,
    discount: 20,
  },
  {
    id: "anniversary-3",
    name: "Luxury Anniversary Setup",
    image: pkg3,
    price: 6999,
    originalPrice: 8999,
    discount: 20,
  },
];

//--------------  room Packages data------------//

export const roomPackages = [
  {
    id: "room-1",
    name: "Simple Room Decor",
    image: pkg1,
    price: 1999,
    originalPrice: 2499,
    discount: 20,
  },
  {
    id: "room-2",
    name: "LED + Balloon Setup",
    image: pkg2,
    price: 2999,
    originalPrice: 3799,
    discount: 21,
  },
];

//--------------  house Packages data------------//

export const housePackages = [
  {
    id: "house-1",
    name: "Traditional Welcome Setup",
    image: pkg3,
    price: 3999,
    originalPrice: 4999,
    discount: 20,
  },
  {
    id: "house-2",
    name: "Balloon Entrance Decor",
    image: pkg4,
    price: 2999,
    originalPrice: 3999,
    discount: 25,
  },
];

//--------------  baby Packages  data------------//

export const babyPackages = [
  {
    id: "baby-1",
    name: "Baby Welcome Theme",
    image: pkg1,
    price: 3999,
    originalPrice: 4999,
    discount: 20,
  },
  {
    id: "baby-2",
    name: "Gender Reveal Setup",
    image: pkg2,
    price: 4499,
    originalPrice: 5499,
    discount: 18,
  },
];

//-------------- popular packages data------------//
// IDs reference the category-specific arrays above so ServicePage finds them correctly

export const packages = [
  {
    id: "birthday-1",
    title: "Basic Birthday Decor",
    price: 1999,
    image: pkg1,
    features: ["Balloon setup", "Birthday foil", "Basic decoration"],
  },
  {
    id: "birthday-2",
    title: "Standard Birthday Setup",
    price: 2999,
    image: pkg2,
    features: ["Balloons + backdrop", "Name foil", "Table decor"],
  },
  {
    id: "birthday-4",
    title: "Premium Birthday Setup ✨",
    price: 7999,
    image: pkg3,
    features: ["Backdrop + lights", "Premium balloons", "Custom theme"],
  },
  {
    id: "anniversary-1",
    title: "Romantic Surprise Setup",
    price: 2999,
    image: pkg4,
    features: ["Balloons + lights", "Bed decoration", "Name customization"],
  },
  {
    id: "anniversary-2",
    title: "Anniversary Decoration",
    price: 3499,
    image: pkg1,
    features: ["Romantic balloons", "Candles setup", "Special arrangement"],
  },
  {
    id: "kids-1",
    title: "Kids Theme Party",
    price: 4999,
    image: pkg2,
    features: ["Theme balloons", "Cartoon setup", "Backdrop decoration"],
  },
  {
    id: "baby-1",
    title: "Baby Shower Decor",
    price: 3999,
    image: pkg3,
    features: ["Theme setup", "Balloon arch", "Custom colors"],
  },
  {
    id: "baby-2",
    title: "Welcome Baby Setup",
    price: 4499,
    image: pkg4,
    features: ["Balloon decor", "Name board", "Cute theme"],
  },
  {
    id: "room-1",
    title: "Custom Event Decor",
    price: 4999,
    image: pkg1,
    features: ["Fully customizable", "Premium setup", "Any occasion"],
  },
];

//-------------- testimonials data------------//

export const reviews = [
  {
    name: "Arjun Sharma",
    tag: "Birthday Party",
    text: "The space transformation was incredible. They turned our living room into a cosmic adventure. My son was speechless!",
    rating: 5,
  },
  {
    name: "Priya Das",
    tag: "Anniversary Decor",
    text: "Professional, punctual, and very creative. The design aesthetic matched the quality of their physical setup perfectly.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    tag: "Corporate Event",
    text: "Highly recommended for modern party aesthetics in West Bengal. The attention to detail is 10/10.",
    rating: 5,
  },
  {
    name: "Sneha Kapoor",
    tag: "Baby Shower",
    text: "The floral arrangements were breathtaking. We received endless compliments on the décor. Simply perfect.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    tag: "Engagement Party",
    text: "They made the entire process stress-free. The gradient accents and lighting truly wowed our guests.",
    rating: 5,
  },
  {
    name: "Anita Roy",
    tag: "Fairy Tale Theme",
    text: "Magical experience! The team listened to exactly what we wanted and delivered even more. Highly professional.",
    rating: 4,
  },
];

//-------------- Trust bar data------------//

export const items = [
  { icon: "⭐", text: "4.8 Rating", sub: "Google & Trustpilot" },
  { icon: "🎉", text: "300+ Events", sub: "Successfully Managed" },
  { icon: "⏱", text: "Fast Setup", sub: "Same Day Execution" },
  { icon: "📍", text: "Kolkata Based", sub: "Local Expertise" },
];

//-------------- how it works data------------//
export const steps = [
  {
    title: "Select a Theme",
    desc: "Pick from our premium galaxy, floral, or fairytale packages.",
    icon: "✨",
    color: "from-purple-500 to-indigo-500",
  },
  {
    title: "Schedule Date",
    desc: "Tell us when and where. We handle the timeline and logistics.",
    icon: "📅",
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Party Time",
    desc: "Sit back while we transform your space into a celebration.",
    icon: "🚀",
    color: "from-blue-500 to-cyan-500",
  },
];
