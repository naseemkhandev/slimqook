import { useSmoothScroll } from "./lib/smoothScroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Concept from "./components/Concept";
import Gallery from "./components/Gallery";
import SplitConcept from "./components/SplitConcept";
import Quote from "./components/Quote";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFab from "./components/WhatsAppFab";

export default function App() {
  useSmoothScroll();
  return (
    <div className="relative bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Concept />
        <Gallery />
        <SplitConcept />
        <Quote />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
