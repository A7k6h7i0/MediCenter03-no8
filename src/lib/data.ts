import { unsplash } from "./images";

export const site = {
  name: "MediCenter",
  tagline: "Health Medical Clinic",
  phone: "(510) 210-5225",
  email: "contact@medicenter.com",
  address: "2702 Memory Lane, Chicago, IL 60605",
  emergency: "(510) 210-5225",
};

export const openingHours = [
  { day: "Monday - Thursday", time: "8.00 - 17.00" },
  { day: "Friday", time: "9.00 - 18.00" },
  { day: "Saturday", time: "9.30 - 17.30" },
  { day: "Sunday", time: "9.30 - 15.00" },
];

export const heroSlides = [
  {
    title: "Modern. Elegant. Medicenter",
    subtitle: "For healthcare professionals and institutions. Designed with detail in mind.",
    image: unsplash("hospital", 1920),
  },
  {
    title: "Show Your Schedule With Timetable",
    subtitle: "Organize and visualize your week with build-in timetable.",
    image: unsplash("doctorPatient", 1920),
  },
  {
    title: "The #1 Selling Medical Theme",
    subtitle: "Limitless possibilities with drag & drop page builder.",
    image: unsplash("hospitalCorridor", 1920),
  },
];

export const infoBoxes = [
  {
    title: "Emergency Case",
    description:
      "If you need a doctor urgently outside of medicenter opening hours, call emergency appointment number for emergency service.",
    icon: "emergency",
    color: "bg-mc-red",
  },
  {
    title: "Doctors Timetable",
    description:
      "Here at medicenter we have individual doctor's lists. Click read more below to see services and current timetable for our doctors.",
    icon: "calendar",
    color: "bg-mc-blue",
    link: "/timetable",
  },
  {
    title: "Opening Hours",
    description: "",
    icon: "clock",
    color: "bg-mc-green",
    isHours: true,
  },
];

export const counters = [
  { value: 20537, label: "HOSPITALIZATIONS", icon: "bed" },
  { value: 13904, label: "AMBULATORY CASES", icon: "ambulatory" },
  { value: 340, label: "EMPLOYED DOCTORS", icon: "doctor" },
  { value: 129384, label: "LABORATORY TESTS", icon: "lab" },
];

export const services = [
  {
    title: "HEALTHCARE CENTER",
    description:
      "Our goal is to provide a patient-centered medical home for all patients",
    icon: "healthcare",
  },
  {
    title: "IMMEDIATE CARE",
    description:
      "Effective and affordable treatment for non-life threatening illnesses",
    icon: "immediate",
  },
  {
    title: "DIAGNOSTIC CENTER",
    description:
      "Offers a wide array of reliable lab and diagnostic imaging services",
    icon: "diagnostic",
  },
];

export const doctors = [
  {
    name: "Ann Blyumin, Prof.",
    role: "Pediatric Clinic",
    image: unsplash("doctorFemale", 400),
  },
  {
    name: "Clare Mitchell, Prof.",
    role: "Pediatric Clinic",
    image: unsplash("doctorFemale2", 400),
  },
  {
    name: "Earlene Milone, Prof.",
    role: "Laryngological Clinic",
    image: unsplash("doctorMale", 400),
  },
  {
    name: "Greta Midler",
    role: "Management",
    image: unsplash("doctorMale4", 400),
  },
  {
    name: "John D. Tom",
    role: "Outpatient Surgery",
    image: unsplash("doctorMale2", 400),
  },
  {
    name: "Norma Blueman",
    role: "Dental Clinic",
    image: unsplash("doctorFemale2", 400),
  },
  {
    name: "Robert Brown, Prof.",
    role: "Gynaecological Clinic",
    image: unsplash("doctorMale", 400),
  },
  {
    name: "Robert van Hex",
    role: "Outpatient Rehabilitation",
    image: unsplash("doctorMale3", 400),
  },
  {
    name: "Sue Collins",
    role: "Ophthalmology Clinic",
    image: unsplash("doctorFemale", 400),
  },
  {
    name: "Tim Duncan",
    role: "Gynaecological Clinic",
    image: unsplash("doctorMale", 400),
  },
];

export const testimonials = [
  {
    quote:
      "I actually felt as if I was staying at a hotel of good reputation. Everyone was extremely friendly and professional. This was the cleanest medical establishment I've ever been in.",
    author: "John Marco",
  },
  {
    quote:
      "Prior to my stay at Medicenter, I was aware of their stellar reputation and multiple friends commented about how lucky I was to have my surgery scheduled there.",
    author: "Marilu Henner",
  },
  {
    quote:
      "I was very pleased with my stay at Medicenter. The care that I was given by the nursing staff was as if I was one of their family members.",
    author: "Adam Lambda",
  },
];

export const whyChoose = [
  { title: "Blood clotting disorder", description: "Donec ipsum diam, pretium mollis dapibus risus. Nullam dolor nibh pulvinar at interdum eget." },
  { title: "Generics strategies", description: "Donec ipsum diam, pretium mollis dapibus risus. Nullam dolor nibh pulvinar at interdum eget." },
  { title: "Wound healing genes", description: "Donec ipsum diam, pretium mollis dapibus risus. Nullam dolor nibh pulvinar at interdum eget." },
  { title: "Springtime allergies", description: "Donec ipsum diam, pretium mollis dapibus risus. Nullam dolor nibh pulvinar at interdum eget." },
  { title: "Studies of genetic", description: "Donec ipsum diam, pretium mollis dapibus risus. Nullam dolor nibh pulvinar at interdum eget." },
  { title: "Muscle fitness", description: "Donec ipsum diam, pretium mollis dapibus risus. Nullam dolor nibh pulvinar at interdum eget." },
];

export const pricingPlans = [
  {
    name: "Basic Care",
    price: 49,
    period: "month",
    features: ["General consultation", "Basic lab tests", "Email support", "Health records"],
    featured: false,
  },
  {
    name: "Family Plan",
    price: 129,
    period: "month",
    features: ["All Basic features", "4 family members", "Priority scheduling", "24/7 nurse line"],
    featured: true,
  },
  {
    name: "Premium",
    price: 199,
    period: "month",
    features: ["All Family features", "Specialist visits", "Home visits", "Dedicated coordinator"],
    featured: false,
  },
];

export const blogPosts = [
  {
    slug: "importance-of-regular-checkups",
    title: "The Importance of Regular Health Checkups",
    excerpt: "Preventive care saves lives. Learn why annual visits matter for every age group.",
    date: "May 12, 2026",
    image: unsplash("medicalExam", 800),
    category: "Health Tips",
  },
  {
    slug: "understanding-heart-health",
    title: "Understanding Heart Health in 2026",
    excerpt: "Cardiovascular disease remains a leading concern. Our specialists share practical advice.",
    date: "April 28, 2026",
    image: unsplash("cardiology", 800),
    category: "Cardiology",
  },
  {
    slug: "pediatric-wellness-guide",
    title: "A Parent's Guide to Pediatric Wellness",
    excerpt: "From vaccinations to nutrition, everything you need for your child's healthy growth.",
    date: "April 15, 2026",
    image: unsplash("parentChild", 800),
    category: "Pediatrics",
  },
];

export const pediatricsImage = unsplash("pediatrics", 800);

export const departments = [
  {
    title: "Cardiology",
    desc: "Comprehensive heart care with advanced diagnostics and treatment.",
    image: unsplash("cardiology", 600),
  },
  {
    title: "Pediatrics",
    desc: "Dedicated care for infants, children, and adolescents.",
    image: unsplash("pediatrics", 600),
  },
  {
    title: "Orthopedics",
    desc: "Treatment for bones, joints, muscles, and sports injuries.",
    image: unsplash("hospitalCorridor", 600),
  },
  {
    title: "Dermatology",
    desc: "Skin health services from routine checks to specialized care.",
    image: unsplash("medicalExam", 600),
  },
];

export const birthCenterImage = unsplash("newborn", 800);

export const welcomeImage = unsplash("hospitalCorridor", 800);

export const galleryImages = [
  unsplash("doctorPatient", 600),
  unsplash("hospital", 600),
  unsplash("medicalExam", 600),
  unsplash("hospitalCorridor", 600),
  unsplash("laboratory", 600),
  unsplash("laboratory", 600),
  unsplash("cardiology", 600),
  unsplash("pediatrics", 600),
];

export const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Pages",
    href: "#",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Our Doctors", href: "/doctors" },
      { label: "Timetable", href: "/timetable" },
      { label: "Pricing", href: "/pricing" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact", href: "/contact" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const immediateCareItems = [
  ["Behavioral health", "Earaches of infections", "Broken bones", "Minor burns"],
  ["Minor cuts and wounds", "Urinary tract infections", "Upset stomach", "Flue and more…"],
];

export const birthStats = [
  { label: "Remember the stay well", value: 92 },
  { label: "Rate the kitchen well", value: 85 },
  { label: "Benefited from classes", value: 65 },
];
