import { motion } from "motion/react";
import buildingBg from "../assets/images/building_led_display_1781832929308.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0b] pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={buildingBg}
          alt="Digital Signage Background"
          className="w-full h-full object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 flex flex-col items-center"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block px-3 py-1 bg-blue-600/10 border border-blue-600 rounded text-blue-500 text-[10px] font-bold uppercase tracking-widest mb-4"
          >
            Build your impact
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-none mb-6 uppercase text-white">
            Captivate Audiences with <br />
            <span className="text-blue-600">
              Digital Signage.
            </span>
          </h1>
          
          <p className="max-w-2xl text-zinc-400 text-lg md:text-xl leading-relaxed font-normal">
            Canada's premier supplier for commercial LED displays, high-brightness storefronts, and interactive wayfinding.
          </p>

          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md mx-auto">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#quote"
              className="w-full sm:w-auto bg-white text-black py-3 px-8 font-bold rounded hover:bg-zinc-200 transition-colors uppercase text-xs tracking-tighter text-center"
            >
              Start Your Project
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#work"
              className="w-full sm:w-auto bg-zinc-800/50 text-white border border-zinc-700 py-3 px-8 rounded uppercase text-xs tracking-tighter font-bold hover:bg-zinc-800 transition-colors text-center inline-block"
            >
              View Our Work
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
