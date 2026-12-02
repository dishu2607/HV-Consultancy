import { useEffect } from "react";
import ScrollProgress from "./components/ScrollProgress";
import ServiceTicker from "./components/ServiceTicker";
import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Deliverables from "./sections/Deliverables";
import FAQs from "./sections/FAQs";
import Testimonials from "./sections/Testimonials";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import AITraining from "./components/AITraining";

const path = window.location.pathname.replace(/\/+$/, "") || "/";

export default function App() {
  // when arriving from /ai-training via a link like /#contact, scroll to that section
  useEffect(() => {
    if (path === "/" && window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 150);
    }
  }, []);

  if (path === "/ai-training") {
    return (
      <div className="min-h-screen">
        <ScrollProgress />
        <Nav />
        <AITraining />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Nav />
      <Hero />
      <ServiceTicker />
      <About />
      <Services />
      <Deliverables />
      <FAQs />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}