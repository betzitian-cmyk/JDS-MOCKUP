import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Maximize2, X, CheckCircle2 } from "lucide-react";

export function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const categories = ["All", "Retail", "Corporate", "Quick Service"];

  const projects = [
    {
      id: 1,
      title: "Flagship Retail Experience",
      client: "Aura Boutique",
      category: "Retail",
      image: "https://images.unsplash.com/photo-1567406981146-5b682333dbed?auto=format&fit=crop&w=1200&q=80",
      description: "A breathtaking 3x3 curved video wall welcoming visitors with high-impact seasonal campaigns and interactive fitting room displays.",
      fullDescription: "Aura Boutique wanted to create a striking first impression at their new downtown flagship. We designed, procured, and installed a massive 3x3 curved LED video wall wrapping around their central staircase. Augmented by interactive touch displays near fitting rooms, the deployment has elevated their modern brand identity.",
      outcomes: ["Increased average dwell time by 15%", "Foot traffic up by 25,000 monthly visitors", "Seamless CMS integration with their global media team"],
      stats: { roi: "+34%", traffic: "25k/mo" }
    },
    {
      id: 2,
      title: "Global HQ Directory",
      client: "Nexus Financial",
      category: "Corporate",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      description: "Networked 4K wayfinding kiosks and elevator lobby screens, integrated with corporate communications for real-time announcements.",
      fullDescription: "Nexus Financial's sprawling 40-story headquarters presented significant navigation challenges for guests and new employees. We deployed 24 custom-branded 4K interactive wayfinding kiosks across the campus, accompanied by synchronized elevator lobby displays. The system integrates directly with their internal directory and emergency alert protocols.",
      outcomes: ["Decreased reception desk inquiries by 40%", "Real-time emergency broadcast capability established", "Sleek, architectural hardware design matching lobby aesthetics"],
      stats: { roi: "N/A", traffic: "10k/day" }
    },
    {
      id: 3,
      title: "Drive-Thru Menu optimization",
      client: "Burger Palace",
      category: "Quick Service",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
      description: "Ultra-bright, weather-proof outdoor LED menu boards featuring AI-driven dynamic pricing and weather-based recommendations.",
      fullDescription: "To speed up drive-thru service and boost upsells, Burger Palace upgraded to our IP68-rated, 4000-nit outdoor digital menu boards across 50 locations. The system uses localized weather data to trigger hot or cold beverage promotions automatically, and integrates with their POS for real-time inventory adjustments.",
      outcomes: ["18% increase in promotional item attach rate", "Eliminated monthly printing costs for static menus", "Zero downtime during extreme winter weather conditions"],
      stats: { roi: "+18%", traffic: "4k/day" }
    },
    {
      id: 4,
      title: "Immersive Automotive Showroom",
      client: "Velocity Motors",
      category: "Retail",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80",
      description: "Custom touch-interactive transparent OLEDs allowing customers to customize vehicles in 3D right on the showroom floor.",
      fullDescription: "Velocity Motors engaged us to bridge the gap between their limited physical showroom space and their massive vehicle configuration options. We installed cutting-edge transparent OLED displays paired with high-performance edge compute units, allowing clients to virtually \"paint\" and configure cars in real-time 3D.",
      outcomes: ["Record engagement leading to a 42% ROI in year one", "Reduced the need for physical floor inventory", "Award-winning retail technology implementation"],
      stats: { roi: "+42%", traffic: "500/mo" }
    },
    {
      id: 5,
      title: "Trading Floor Video Wall",
      client: "Equinox Capital",
      category: "Corporate",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
      description: "A continuous 50-foot fine-pitch LED ribbon displaying real-time market data, global news, and internal performance metrics.",
      fullDescription: "In the fast-paced trading environment of Equinox Capital, information is everything. Our engineering team designed a completely custom, wrap-around 1.2mm fine-pitch LED ribbon display spanning 50 feet. Driven by specialized multi-output media servers, it displays high-fidelity real-time ticker data and global news feeds without frame tearing.",
      outcomes: ["Zero latency data visualization", "Seamless 50-foot continuous image without bezels", "High-redundancy architecture for flawless 24/5 operation"],
      stats: { roi: "N/A", traffic: "High" }
    },
    {
      id: 6,
      title: "Digital Cafe Ordering",
      client: "Brew Culture",
      category: "Quick Service",
      image: "https://images.unsplash.com/photo-1521017432531-fbd92076e512?auto=format&fit=crop&w=1200&q=80",
      description: "Sleek, integrated POS and self-ordering tablet kiosks paired with dynamic digital menu boards behind the counter.",
      fullDescription: "Brew Culture wanted a minimalist, frictionless ordering experience for their high-traffic urban coffee shops. We sourced, branded, and installed 10-inch capacitive touch self-ordering stations. We paired these with ultra-wide stretch displays above the barista station showing order status and dynamic menu content.",
      outcomes: ["Reduced queue times during morning rush by 30%", "22% higher average ticket size on kiosk orders", "Modern, cohesive aesthetic that matches their brand tone"],
      stats: { roi: "+22%", traffic: "1.2k/day" }
    }
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <section className="py-24 bg-zinc-950 relative overflow-hidden" id="work">
        {/* Background accents */}
        <div className="absolute top-0 right-0 w-1/2 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
        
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
                <span className="text-blue-500 font-bold uppercase tracking-widest text-xs">Featured Work</span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold text-white tracking-tight"
              >
                Transforming spaces into <span className="text-blue-500">experiences</span>
              </motion.h2>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeFilter === category 
                      ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]" 
                      : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 hover:bg-zinc-800"
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group relative rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 transition-colors duration-500 cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                    />
                    <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                        <Maximize2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-black/50 backdrop-blur-md text-white rounded-full border border-white/10">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 relative">
                    <div className="text-xs font-bold px-3 py-1 bg-blue-600 text-white inline-block mb-4 shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                      {project.client}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                    <p className="text-sm text-zinc-400 mb-6 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80">
                      <div className="flex gap-4">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Metrics</span>
                          <span className="text-sm text-white font-medium">{project.stats.roi}</span>
                        </div>
                      </div>
                      <button className="text-xs font-bold uppercase tracking-widest text-blue-500 flex items-center gap-2 group-hover:text-white transition-colors">
                        View Case Study
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="relative w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:w-1/2 h-64 md:h-auto relative shrink-0">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-zinc-950 hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent block md:hidden" />
              </div>

              <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto flex-1 min-h-0">
                <div className="inline-block px-3 py-1 bg-blue-600/10 border border-blue-600/30 rounded text-blue-500 text-[10px] font-bold uppercase tracking-widest mb-6">
                  Case Study
                </div>
                
                <h2 className="text-3xl md:text-4xl font-black italic tracking-tighter text-white uppercase mb-2">
                  {selectedProject.title}
                </h2>
                
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-zinc-800">
                  <span className="text-white font-medium">{selectedProject.client}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span className="text-zinc-400">{selectedProject.category}</span>
                </div>

                <div className="space-y-6 text-zinc-400 text-sm leading-relaxed mb-8">
                  <p>{selectedProject.fullDescription}</p>
                </div>

                <div className="mb-8 p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Project Outcomes</h4>
                  <ul className="space-y-3">
                    {selectedProject.outcomes.map((outcome: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
                  <div>
                    <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Return on Investment</span>
                    <span className="text-2xl text-white font-light">{selectedProject.stats.roi}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Avg. Traffic Engaged</span>
                    <span className="text-2xl text-blue-500 font-light">{selectedProject.stats.traffic}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
