import logo from "../assets/logo.png";
import { FloatingNav } from "./ui/floating-navbar";

// The site's navbar is now the floating pill only (see ui/floating-navbar.jsx).
// Edit the links here.

const LINKS = [
  { name: "Home", link: "/#top" },
  { name: "About", link: "/#about" },
  { name: "Services", link: "/#services" },
  { name: "AI Training", link: "/ai-training", badge: "New" },
];

const RESOURCES = [
  { name: "FAQs", link: "/#faqs" },
  { name: "Testimonials", link: "/#testimonials" },
];

export default function Nav() {
  return (
    <FloatingNav
      logo={logo}
      brand="HV Consultancy"
      navItems={LINKS}
      resources={RESOURCES}
      contactHref="/#contact"
    />
  );
}