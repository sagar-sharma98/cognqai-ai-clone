import { serviceIconUrls, whyChooseIconUrls } from "./siteAssets";

export const NAV_ITEMS = [
  { label: "Home", href: "/#top", path: "/" },
  { label: "About Us", href: "/about-us", path: "/about-us" },
  { label: "Services", href: "/services", path: "/services" },
  { label: "Our Lab", href: "/our-lab", path: "/our-lab" },
  { label: "Blogs", href: "/blogs", path: "/blogs" },
];

export const PLACEHOLDER_PAGE_COPY = {
  "/about-us": {
    title: "About Us",
    description:
      "This is a temporary page for the About Us tab while the full inner pages are being built.",
  },
  "/services": {
    title: "Services",
    description:
      "This is a temporary page for the Services tab while the full inner pages are being built.",
  },
  "/our-lab": {
    title: "Our Lab",
    description:
      "This is a temporary page for the Our Lab tab while the full inner pages are being built.",
  },
  "/blogs": {
    title: "Blogs",
    description:
      "This is a temporary page for the Blogs tab while the full inner pages are being built.",
  },
};

export const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: ["About us", "Careers", "Blogs"],
  },
  {
    title: "AI Solutions",
    links: ["Custom AI Agents", "Voice AI", "Customer Support AI"],
  },
  {
    title: "Services",
    links: ["Workflow Automation", "Predictive Analytics", "All Services ->"],
  },
  {
    title: "Products",
    links: ["All Products", "JobMail AI", "PostGenius AI"],
  },
];

export const SERVICE_CARDS = [
  {
    title: "AI-Powered Customer Service",
    description:
      "Automate 80% of routine queries and turn your support center into a revenue driver.",
    iconUrl: serviceIconUrls.customer,
  },
  {
    title: "Automated Scheduling & Operations",
    description:
      "Eliminate no-shows and recover thousands in lost revenue with intelligent automation.",
    iconUrl: serviceIconUrls.scheduling,
  },
  {
    title: "Intelligent Inventory Management",
    description:
      "Prevent stockouts and make data-driven decisions with predictive forecasting.",
    iconUrl: serviceIconUrls.inventory,
  },
  {
    title: "Micro Tools & Extensions",
    description: "Lightweight tools powered by AI to boost productivity.",
    iconUrl: serviceIconUrls.tools,
  },
];

export const WHY_CHOOSE_REASONS = [
  {
    title: "High-Trust Engineering",
    description: "Research-backed methods with transparent communication.",
    iconUrl: whyChooseIconUrls.handshake,
  },
  {
    title: "Built for Scale",
    description: "Your product grows without breaking.",
    iconUrl: whyChooseIconUrls.scale,
  },
  {
    title: "Gen AI Expertise",
    description: "Deep experience with LLMs and custom AI.",
    iconUrl: whyChooseIconUrls.ai,
  },
  {
    title: "User-Centered Design",
    description: "Every feature is intuitive and purposeful.",
    iconUrl: whyChooseIconUrls.design,
  },
];
