import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Gallery } from "./components/Gallery";
import { CaseStudies } from "./components/CaseStudies";
import { QuoteWidget } from "./components/QuoteWidget";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { Chatbot } from "./components/Chatbot";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white font-sans selection:bg-blue-500 selection:text-[#0a0a0b]">
      <Header />
      <main>
        <Hero />
        <Gallery />
        <CaseStudies />
        <QuoteWidget />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
