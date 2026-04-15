//-------------- hero images-----------//
import hero1 from "../assets/hero1.png";
import hero2 from "../assets/hero2.png";
import hero3 from "../assets/hero3.png";
import hero4 from "../assets/hero4.png";

//-------------- other images------------//
import pkg1 from "../assets/pkg1.jpg";
import pkg2 from "../assets/pkg2.jpg";
import pkg3 from "../assets/pkg3.jpg";
import pkg4 from "../assets/pkg4.jpg";

//-------------- hero data------------//

export const slides = [
  {
    image: hero1,
    title: "Make Every Birthday Special",
    subtitle: "Beautiful balloon setups for unforgettable moments",
    cta: "Book Birthday Decor",
  },
  {
    image: hero2,
    title: "Romantic Surprise Setup",
    subtitle: "Perfect decoration for your special someone",
    cta: "Plan a Surprise",
  },
  {
    image: hero3,
    title: "Fun Kids Theme Parties",
    subtitle: "Creative themes your kids will love",
    cta: "Explore Themes",
  },
  {
    image: hero4,
    title: "Premium Event Decoration",
    subtitle: "Luxury setups for weddings & special events",
    cta: "Get Custom Quote",
  },
];

//-------------- categories section data------------//

export const categories = [
  { id: 1, name: "Birthday Services", image: pkg1 },
  { id: 2, name: "Balloon Decorations", image: pkg2 },
  { id: 3, name: "Kids Theme Decorations", image: pkg3 },
  { id: 4, name: "Anniversary Decorations", image: pkg4 },
  { id: 5, name: "Room Decoration", image: pkg2 }, // Shuffled
  { id: 6, name: "Decorations", image: pkg1 }, // Shuffled
  { id: 7, name: "House Warming", image: pkg3 }, // Shuffled
  { id: 8, name: "Baby Shower", image: pkg4 }, // Shuffled
  { id: 9, name: "Baby Shower", image: pkg2 }, // Shuffled
  { id: 10, name: "Baby Shower", image: pkg1 }, // Shuffled
];

//-------------- Birthday Services data------------//

export const birthdayPackages = [
  {
    name: "Basic Birthday Setup",
    image: pkg1,
    price: 1999,
    originalPrice: 2499,
    discount: 20,
  },
  {
    name: "Premium Birthday Decor",
    image: pkg2,
    price: 3499,
    originalPrice: 4499,
    discount: 22,
  },
  {
    name: "Kids Theme Party",
    image: pkg3,
    price: 4999,
    originalPrice: 5999,
    discount: 17,
  },
  {
    name: "Luxury Birthday Experience",
    image: pkg4,
    price: 7999,
    originalPrice: 9999,
    discount: 20,
  },
  {
    name: "Basic Birthday Setup",
    image: pkg1,
    price: 1999,
    originalPrice: 2499,
    discount: 20,
  },
  {
    name: "Premium Birthday Decor",
    image: pkg2,
    price: 3499,
    originalPrice: 4499,
    discount: 22,
  },
];

//-------------- Balloon Decorations data------------//

export const balloonPackages = [
  {
    name: "Simple Balloon Decor",
    image: pkg1,
    price: 999,
    originalPrice: 1299,
    discount: 23,
  },
  {
    name: "Ring Decoration Setup",
    image: pkg2,
    price: 1999,
    originalPrice: 2499,
    discount: 20,
  },
  {
    name: "Balloon Arch + Backdrop",
    image: pkg3,
    price: 2999,
    originalPrice: 3799,
    discount: 21,
  },
  {
    name: "Full Balloon Theme Setup",
    image: pkg4,
    price: 4499,
    originalPrice: 5499,
    discount: 18,
  },
  {
    name: "Simple Balloon Decor",
    image: pkg1,
    price: 999,
    originalPrice: 1299,
    discount: 23,
  },
  {
    name: "Balloon Arch + Backdrop",
    image: pkg3,
    price: 2999,
    originalPrice: 3799,
    discount: 21,
  },
];

//-------------- popular packages data------------//

export const packages = [
  {
    title: "Basic Birthday Decor ",
    price: "₹1999",
    image: pkg1,
    features: ["Balloon setup", "Birthday foil", "Basic decoration"],
  },
  {
    title: "Standard Birthday Setup ",
    price: "₹2999",
    image: pkg2,
    features: ["Balloons + backdrop", "Name foil", "Table decor"],
  },
  {
    title: "Premium Birthday Setup ✨",
    price: "₹6999",
    image: pkg3,
    features: ["Backdrop + lights", "Premium balloons", "Custom theme"],
  },
  {
    title: "Romantic Surprise Setup ",
    price: "₹3999",
    image: pkg4,
    features: ["Balloons + lights", "Bed decoration", "Name customization"],
  },
  {
    title: "Anniversary Decoration ",
    price: "₹2999",
    image: pkg1,
    features: ["Romantic balloons", "Candles setup", "Special arrangement"],
  },
  {
    title: "Kids Theme Party ",
    price: "₹4999",
    image: pkg2,
    features: ["Theme balloons", "Cartoon setup", "Backdrop decoration"],
  },
  {
    title: "Baby Shower Decor ",
    price: "₹3999",
    image: pkg3,
    features: ["Theme setup", "Balloon arch", "Custom colors"],
  },
  {
    title: "Welcome Baby Setup ",
    price: "₹2999",
    image: pkg4,
    features: ["Balloon decor", "Name board", "Cute theme"],
  },
  {
    title: "Custom Event Decor ",
    price: "Starting ₹4999",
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
