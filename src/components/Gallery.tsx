import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, CheckCircle2 } from "lucide-react";

const products = [
  {
    id: 1,
    title: "Commercial Video Walls",
    description: "Seamless, ultra-narrow bezel LED/LCD video walls for immersive brand experiences.",
    fullDescription: "Command attention with our state-of-the-art commercial video walls. Engineered for 24/7 operation, these displays offer ultra-narrow bezels, creating a virtually seamless canvas for your most ambitious content. Perfect for control rooms, retail flagships, and corporate lobbies where visual impact is non-negotiable.",
    features: ["< 0.8mm to 3.5mm bezel-to-bezel width", "Calibrated color uniformity", "Redundant power supplies", "Advanced thermal management"],
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    title: "Interactive Wayfinding",
    description: "Touch-enabled map kiosks for malls, campuses, and large corporate facilities.",
    fullDescription: "Transform how visitors navigate your space with intuitive interactive wayfinding kiosks. Featuring responsive PCAP touch technology, high-brightness displays, and custom-designed 3D maps, our solutions reduce visitor anxiety and improve facility flow while gathering valuable interaction analytics.",
    features: ["10-point multi-touch PCAP glass", "ADA-compliant interactive zones", "Analytics and heatmap tracking", "Remote map updates via CMS"],
    image: "https://images.unsplash.com/photo-1533036665795-3cae746779fc?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 3,
    title: "Digital Menu Boards",
    description: "Dynamic menu systems with dayparting and easy central management.",
    fullDescription: "Drive sales and streamline operations with intelligent digital menu boards. Our systems support automated dayparting, allowing you to seamlessly switch between breakfast, lunch, and dinner menus. Easily highlight promotions, adjust pricing across multiple locations, and ensure brand consistency.",
    features: ["Automated dayparting schedules", "POS system integration", "High-contrast text legibility", "Centralized multi-site management"],
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 4,
    title: "Corporate Communication",
    description: "Lobby displays and meeting room signs connected to your company data.",
    fullDescription: "Modernize your workplace with enterprise-grade corporate communication displays. From stunning lobby greeting screens to integrated meeting room signs that sync with your calendar system, we help you keep employees informed, engaged, and aligned with company goals.",
    features: ["Calendar integration (O365/Google Workspace)", "Live data dashboarding", "Emergency alert overrides", "Employee engagement tracking"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 5,
    title: "Outdoor LED Displays",
    description: "High-brightness, weather-ready advertising screens built for impact.",
    fullDescription: "Capture attention in any environment with our rugged, high-brightness outdoor LED displays. Built to withstand extreme temperatures, precipitation, and direct sunlight, these screens ensure your message is always vibrant and visible, day or night.",
    features: ["IP65/IP68 weather resistance", "Up to 10,000 nits brightness", "Automatic ambient light sensors", "Vandal-resistant enclosures"],
    image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 6,
    title: "Retail Window Signage",
    description: "Sunlight-readable displays designed to capture foot traffic attention.",
    fullDescription: "Turn passersby into customers with our ultra-bright retail window displays. Specially designed to combat direct sunlight glare, these high-luminescence screens maintain perfect color accuracy and visibility, ensuring your window campaigns never look washed out.",
    features: ["Up to 4000 nits brightness", "Polarized sunglass viewability", "Fanless quiet operation", "Slim profile design"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000",
  }
];

export function Gallery() {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  return (
    <>
      <section id="gallery" className="py-24 bg-[#0a0a0b] border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 mb-4"
              >
                <div className="w-12 h-px bg-blue-500"></div>
                <h2 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-0">Hardware</h2>
              </motion.div>
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-black italic tracking-tighter text-white uppercase"
              >
                Our Solutions
              </motion.h3>
            </div>
            <motion.p 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-zinc-500 max-w-md text-sm leading-relaxed"
            >
              Explore our diverse range of high-performance digital displays tailored for any environment, from seamless video walls to sunlight-readable kiosks.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800 aspect-[4/5] cursor-pointer hover:border-blue-500/50 shadow-2xl transition-all duration-500"
              >
                <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-color-burn pointer-events-none" />
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-90"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-8 transition-opacity duration-300 z-20">
                  <div className="overflow-hidden mb-2">
                    <h3 className="text-2xl font-bold text-white uppercase tracking-tighter transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {product.title}
                    </h3>
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-blue-400 text-sm opacity-0 group-hover:opacity-100 transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      {product.description}
                    </p>
                  </div>
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white backdrop-blur-md">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
              onClick={() => setSelectedProduct(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="relative w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:w-1/2 h-64 md:h-auto relative shrink-0">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-zinc-950 hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent block md:hidden" />
              </div>

              <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto flex-1 min-h-0">
                <div className="inline-block px-3 py-1 bg-blue-600/10 border border-blue-600/30 rounded text-blue-500 text-[10px] font-bold uppercase tracking-widest mb-6">
                  Hardware Solution
                </div>
                <h2 className="text-3xl md:text-4xl font-black italic tracking-tighter text-white uppercase mb-6">
                  {selectedProduct.title}
                </h2>
                <div className="space-y-6 text-zinc-400 text-sm leading-relaxed mb-8">
                  <p>{selectedProduct.fullDescription}</p>
                </div>

                <div className="mb-8">
                  <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Key Features</h4>
                  <ul className="space-y-3">
                    {selectedProduct.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                        <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 border-t border-zinc-800">
                  <a 
                    href="#quote"
                    onClick={() => setSelectedProduct(null)}
                    className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded uppercase text-xs tracking-tighter hover:bg-blue-500 transition-colors gap-2 group"
                  >
                    Configure & Quote
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
