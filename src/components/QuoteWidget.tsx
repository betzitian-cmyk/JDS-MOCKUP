import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useState } from "react";

const options = {
  type: [
    { id: "indoor", label: "Indoor Display", basePrice: 1200 },
    { id: "outdoor", label: "Outdoor LED", basePrice: 3500 },
    { id: "kiosk", label: "Interactive Kiosk", basePrice: 2800 },
    { id: "videowall", label: "Video Wall", basePrice: 8000 },
  ],
  size: [
    { id: "sm", label: "Small (up to 43\")", multiplier: 1 },
    { id: "md", label: "Medium (55\" - 65\")", multiplier: 1.5 },
    { id: "lg", label: "Large (75\"+)", multiplier: 2.2 },
  ],
  addons: [
    { id: "install", label: "Professional Installation", price: 500 },
    { id: "software", label: "CMS Software Licences (1 yr)", price: 300 },
    { id: "content", label: "Custom Content Creation", price: 800 },
  ]
};

export function QuoteWidget() {
  const [selectedType, setSelectedType] = useState(options.type[0]);
  const [selectedSize, setSelectedSize] = useState(options.size[1]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const calculateEstimate = () => {
    let total = selectedType.basePrice * selectedSize.multiplier;
    selectedAddons.forEach(addonId => {
      const addon = options.addons.find(a => a.id === addonId);
      if (addon) total += addon.price;
    });
    return total;
  };

  return (
    <section id="quote" className="py-24 bg-[#0a0a0b] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">Project Builder</h2>
          <h3 className="text-3xl md:text-5xl font-black italic tracking-tighter text-white mb-4 uppercase">Instant Quote</h3>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Configure your custom digital signage solution and get a transparent estimate in seconds.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Side */}
          <div className="lg:col-span-2 space-y-8 bg-zinc-900/50 p-8 rounded border border-zinc-800">
            {/* Display Type */}
            <div>
              <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-4">1. Screen Type</label>
              <div className="grid sm:grid-cols-2 gap-4">
                {options.type.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type)}
                    className={`p-4 rounded text-left transition-all border ${
                      selectedType.id === type.id 
                        ? "bg-zinc-800 border-blue-600 text-blue-400" 
                        : "bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-zinc-500"
                    }`}
                  >
                    <div className="font-semibold text-sm">{type.label}</div>
                    <div className="text-xs opacity-70 mt-1">From ${type.basePrice}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-4">2. Display Size</label>
              <div className="grid sm:grid-cols-3 gap-4">
                {options.size.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    className={`p-4 rounded text-center transition-all border ${
                      selectedSize.id === size.id 
                        ? "bg-zinc-800 border-blue-600 text-blue-400" 
                        : "bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-zinc-500"
                    }`}
                  >
                    <div className="font-medium text-sm">{size.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div>
              <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-4">3. Deployment Services</label>
              <div className="space-y-3">
                {options.addons.map((addon) => {
                  const isSelected = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`w-full p-4 rounded flex items-center justify-between transition-all border ${
                        isSelected
                          ? "bg-zinc-800 border-blue-600 text-blue-400"
                          : "bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-zinc-500"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-sm flex items-center justify-center border ${isSelected ? 'bg-blue-600 border-blue-600' : 'border-zinc-500'}`}>
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className="font-medium text-sm">{addon.label}</span>
                      </div>
                      <span className="text-sm">+${addon.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Result Side */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-zinc-900 border border-zinc-800 p-8 rounded flex flex-col h-[calc(100%-2rem)] max-h-[600px]">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">Investment Summary</h3>
              
              <div className="space-y-4 flex-grow text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Display Type</span>
                  <span className="text-white">{selectedType.label}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Size Factor</span>
                  <span className="text-white">{selectedSize.label} ({selectedSize.multiplier}x)</span>
                </div>
                {selectedAddons.map(id => {
                  const addon = options.addons.find(a => a.id === id);
                  if (!addon) return null;
                  return (
                    <div key={id} className="flex justify-between text-zinc-400">
                      <span>{addon.label}</span>
                      <span className="text-white">+${addon.price}</span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 mt-6 border-t border-zinc-800">
                <div className="flex justify-between items-end mb-6">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Total Estimate</span>
                  <motion.span 
                    key={calculateEstimate()}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-3xl font-bold text-white"
                  >
                    ${calculateEstimate().toLocaleString()}
                  </motion.span>
                </div>
                
                <p className="text-[10px] text-zinc-500 mb-6 uppercase tracking-wider">
                  *Preliminary estimate. Subject to site survey.
                </p>

                <button className="w-full py-3 bg-white text-black font-bold rounded hover:bg-zinc-200 transition-colors uppercase text-xs tracking-tighter">
                  Download PDF Estimate
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
