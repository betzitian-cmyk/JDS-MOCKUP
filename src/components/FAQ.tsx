import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What industries do you serve?",
    answer: "We provide digital signage solutions across various sectors including retail, corporate, education, healthcare, hospitality, and transportation. Our custom solutions are adaptable to practically any environment."
  },
  {
    question: "Do you offer installation services?",
    answer: "Yes, we offer end-to-end services. Our professional team handles everything from site surveys and structural engineering to mounting, cabling, and software configuration."
  },
  {
    question: "How do I update the content on my screens?",
    answer: "Our displays are powered by an intuitive cloud-based Content Management System (CMS). You can upload, schedule, and deploy images, videos, and live data to one or thousands of screens from any web browser."
  },
  {
    question: "Are your outdoor displays weather-proof?",
    answer: "Absolutely. Our outdoor LED and LCD solutions feature IP65+ rugged enclosures, active cooling/heating systems, and ultra-high brightness (up to 4000 nits) to remain visible and protected in extreme conditions."
  },
  {
    question: "What is the typical lead time for a project?",
    answer: "Standard indoor displays typically take 2-4 weeks from order to installation. Custom enclosures, large-scale video walls, and specialized outdoor setups generally require 6-10 weeks."
  },
  {
    question: "Do you provide hardware warranties?",
    answer: "Yes, all our commercial-grade displays come with a minimum 3-year standard manufacturer warranty. We also offer extended 5-year warranties and optional advanced replacement SLAs for mission-critical installations."
  },
  {
    question: "Can your displays integrate with our existing software?",
    answer: "Depending on the CMS you choose, our systems can pull live data via APIs, RSS feeds, HTML5 widgets, and natively integrate with platforms like Microsoft Power BI, Office 365, Google Workspace, and various POS systems."
  },
  {
    question: "Do you support touch-screen and interactive applications?",
    answer: "Yes. From 10-point capacitive touch (PCAP) kiosks to custom interactive wayfinding and 3D product configurators, we build solutions that let users physically engage with your content."
  },
  {
    question: "What is the difference between LED and LCD video walls?",
    answer: "LCD walls use individual panels with ultra-narrow bezels (< 0.8mm), which are cost-effective for indoor close-up viewing. Direct-View LED walls use seamless pixel modules (no bezels) offering higher brightness and curved configurations, often used for large-scale or outdoor applications."
  },
  {
    question: "Do you offer leasing or financing options?",
    answer: "We offer flexible Hardware-as-a-Service (HaaS) leasing models, allowing you to bundle hardware, software, installation, and ongoing support into a predictable monthly operational expense rather than a large upfront capital expenditure."
  },
  {
    question: "What happens if a screen breaks or goes offline?",
    answer: "Our remote monitoring tools immediately alert our support team to connectivity or hardware faults. Many software issues can be resolved remotely. For hardware failures, our field technicians provide rapid on-site replacement."
  },
  {
    question: "Can I manage different content across multiple locations?",
    answer: "Yes. Our enterprise CMS allows you to group screens by location, zone, or tag. You can push a global promotion to all stores instantly or schedule hyper-local content specific to a single region or single screen."
  },
  {
    question: "How energy-efficient are your displays?",
    answer: "Our modern commercial displays use edge-lit or direct-lit LED technology with automatic ambient light sensors that dim the screen when the room is dark, significantly reducing power draw and extending the panel's lifespan."
  },
  {
    question: "Do I need a special media player for each screen?",
    answer: "It depends on the complexity of your content. Many of our commercial displays feature robust built-in System-on-Chip (SoC) players running Android or Tizen. However, for complex 4K video walls or heavy interactive 3D apps, we provide dedicated external media servers."
  },
  {
    question: "Is training provided for my team?",
    answer: "Yes, full onboarding and CMS training are included with every installation. We also provide documentation and ongoing chat/email support to ensure your team is confident managing the network."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#0a0a0b] border-t border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Quick FAQ</h2>
          <h3 className="text-3xl md:text-5xl font-black italic tracking-tighter text-white uppercase">Common Questions</h3>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-zinc-800/30 rounded overflow-hidden transition-colors hover:bg-zinc-800 border border-transparent hover:border-zinc-800/50"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <span className="text-sm font-semibold text-zinc-200">{faq.question}</span>
                  <div className="flex-shrink-0 text-blue-500 font-bold ml-4">
                    {isOpen ? "−" : "+"}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 text-xs text-zinc-500 leading-relaxed font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
