import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, X, ArrowRight, PlayCircle } from "lucide-react";

const testimonials = [
  {
    id: 1,
    content: "The video wall JDS Displays installed in our flagship store completely transformed the shopper experience. The impact on foot traffic was immediate.",
    fullStory: "When Luxe Fashion Group wanted to redesign their Yorkdale mall flagship, they needed a visual anchor. We conceptualized and deployed a 4K fine-pitch LED wall that synchronized perfectly with their seasonal fashion shows and ambient store lighting. The result wasn't just a screen; it was an architectural feature that doubled their dwell time.",
    author: "Sarah Jenkins",
    role: "Retail Director",
    company: "Luxe Fashion Group",
    metrics: { traffic: "+40%", dwellTime: "12m avg" },
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 2,
    content: "We needed robust outdoor menus that could survive Canadian winters. Their high-brightness displays have been flawless through rain, snow, and glare.",
    fullStory: "QuickBite Restaurants faced extreme weather challenges in their drive-thrus, with -30°C winters and blinding summer sun rendering standard screens useless. JDS deployed IP68 fully sealed, 4500-nit outdoor displays with embedded heating elements. Since deployment, QuickBite has experienced zero hardware failures.",
    author: "Michael Chang",
    role: "Franchise Owner",
    company: "QuickBite Restaurants",
    metrics: { uptime: "99.99%", sales: "+15%" },
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1200",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 3,
    content: "The wayfinding kiosks on our university campus not only look futuristic but the CMS makes it incredibly easy for our IT team to update maps instantly.",
    fullStory: "Metro University's sprawling 200-acre campus confused new students and visitors constantly. By installing 15 custom-designed slim kiosks at strategic intersections, integrated with a real-time responsive mapping CMS, we solved the navigation puzzle. Administrators now push emergency alerts globally in under 5 seconds.",
    author: "Dr. Elena Rostova",
    role: "Head of Operations",
    company: "Metro University",
    metrics: { engagement: "8k/day", updates: "Instant" },
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  }
];

export function Testimonials() {
  const [selectedTestimonial, setSelectedTestimonial] = useState<typeof testimonials[0] | null>(null);

  return (
    <>
      <section id="testimonials" className="py-24 bg-[#0a0a0b] relative border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 mb-4"
              >
                <div className="w-12 h-px bg-blue-500"></div>
                <h2 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-0">Success Stories</h2>
              </motion.div>
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-black italic tracking-tighter text-white uppercase"
              >
                Client Voices
              </motion.h3>
            </div>
            <motion.p 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-zinc-500 max-w-md text-sm leading-relaxed"
            >
              Real outcomes from industry leaders. Discover how our digital signage solutions drive engagement, streamline operations, and elevate physical spaces.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                onClick={() => setSelectedTestimonial(t)}
                className="group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden cursor-pointer hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/20"
              >
                {/* Visual Header */}
                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
                  <img src={t.image} alt={t.company} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 z-20 flex gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-2 bg-blue-600/90 text-white px-4 py-2 rounded-full backdrop-blur-sm text-xs font-bold uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <PlayCircle className="w-4 h-4" />
                      Read Story
                    </div>
                  </div>
                </div>

                <div className="p-8 relative">
                  <div className="absolute -top-10 right-6 z-30">
                    <img src={t.avatar} alt={t.author} className="w-16 h-16 rounded-full border-4 border-zinc-900 object-cover" />
                  </div>
                  
                  <p className="text-zinc-300 text-sm italic mb-8 relative z-10 leading-relaxed tracking-wide min-h-[80px]">
                    "{t.content}"
                  </p>
                  
                  <div className="flex items-end justify-between border-t border-zinc-800/80 pt-6">
                    <div>
                      <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">{t.author}</div>
                      <div className="text-white text-sm font-medium">{t.role}</div>
                      <div className="text-zinc-500 text-xs mt-1">{t.company}</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study / Story Modal */}
      <AnimatePresence>
        {selectedTestimonial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
              onClick={() => setSelectedTestimonial(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="relative w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedTestimonial(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column - Image */}
              <div className="md:w-1/2 h-64 md:h-2/5 lg:h-auto relative shrink-0">
                <img 
                  src={selectedTestimonial.image} 
                  alt={selectedTestimonial.company}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent block md:hidden" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-zinc-950 hidden md:block" />
                <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-[80%] z-20 text-white backdrop-blur-md bg-black/40 border border-white/10 p-6 rounded-xl">
                  <div className="flex items-center gap-4 mb-3">
                    <img src={selectedTestimonial.avatar} alt={selectedTestimonial.author} className="w-12 h-12 rounded-full border-2 border-white object-cover" />
                    <div>
                      <div className="text-sm font-bold">{selectedTestimonial.author}</div>
                      <div className="text-[10px] uppercase tracking-widest text-blue-400">{selectedTestimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-xs italic text-zinc-300 leading-relaxed border-l-2 border-blue-500 pl-3">
                    "{selectedTestimonial.content}"
                  </p>
                </div>
              </div>

              {/* Right Column - Content */}
              <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto flex-1 min-h-0">
                <div className="inline-block px-3 py-1 bg-blue-600/10 border border-blue-600/30 rounded text-blue-500 text-[10px] font-bold uppercase tracking-widest mb-6">
                  Client Success Story
                </div>
                
                <h2 className="text-3xl md:text-4xl font-black italic tracking-tighter text-white uppercase mb-2">
                  {selectedTestimonial.company}
                </h2>
                
                <div className="mb-8">
                  <div className="h-1 w-12 bg-blue-500 rounded mt-4"></div>
                </div>

                <div className="space-y-6 text-zinc-400 text-sm leading-relaxed mb-8">
                  <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">The Challenge & Solution</h4>
                  <p>{selectedTestimonial.fullStory}</p>
                </div>

                <div className="mb-8 p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Key Metrics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(selectedTestimonial.metrics).map(([key, value], idx) => (
                      <div key={idx}>
                        <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">{key}</span>
                        <span className="text-2xl text-blue-500 font-light">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800 flex justify-end">
                  <button onClick={() => setSelectedTestimonial(null)} className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">
                    Close Story
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
