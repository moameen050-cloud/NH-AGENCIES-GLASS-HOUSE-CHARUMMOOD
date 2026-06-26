import { ArrowRight, Phone } from 'lucide-react';
import { businessData } from '../data';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#FCFAF7] pt-24 pb-16 flex items-center">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-[#C5A028]/20 to-transparent blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-[#E8E2D1] to-transparent blur-[100px]" />
        {/* Geometric Glass Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[10%] w-64 h-96 glass-panel rounded-2xl border-white/40 shadow-2xl rotate-12 hidden lg:block"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], rotate: [0, -3, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[15%] left-[5%] w-72 h-48 glass-panel rounded-2xl border-white/40 shadow-2xl -rotate-6 hidden lg:block"
        />
      </div>
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-24 h-1 bg-[#C5A028] mb-8"
            />
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#C5A028] font-bold tracking-[.3em] uppercase text-xs sm:text-sm mb-6"
            >
              Certified Glazing Experts
            </motion.p>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-display font-black tracking-tight text-[#1A1917] leading-[1.05]"
            >
              <span className="block">Premium Glass &</span>
              <span className="text-gradient-gold block mt-2">Aluminium</span>
              <span className="block mt-2">Fabrication</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 max-w-2xl text-lg sm:text-xl text-[#6B6658] leading-relaxed font-light"
            >
              NH Agencies Glass House provides high-precision glazing, custom aluminium fabrication, and facade solutions for residential and commercial projects in {businessData.city}.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
            >
              <a
                href={businessData.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded bg-[#1A1917] px-8 py-5 text-sm font-bold text-white shadow-xl transition-all hover:shadow-2xl focus:outline-none"
              >
                <div className="absolute inset-0 bg-[#C5A028] translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0" />
                <span className="relative z-10 flex items-center gap-2">
                  Visit Our Showroom
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
              <a
                href={`tel:${businessData.phone.replace(/\\s+/g, '')}`}
                className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded border-2 border-[#E8E2D1] bg-white/50 backdrop-blur-sm px-8 py-4 text-sm font-bold text-[#1A1917] transition-all hover:bg-white hover:border-[#C5A028] focus:outline-none"
              >
                <div className="bg-[#F7F4EC] p-2 rounded-full group-hover:bg-[#C5A028]/10 transition-colors">
                  <Phone className="h-4 w-4 text-[#C5A028]" />
                </div>
                Call {businessData.phone}
              </a>
            </motion.div>
          </div>
          
          <div className="lg:col-span-4 relative hidden lg:block">
            {/* Structural graphic / image placeholder */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[4/5] glass-panel rounded-2xl p-8 flex flex-col justify-end overflow-hidden shadow-2xl border-white/50"
            >
               <div className="absolute inset-0 bg-gradient-to-t from-[#1A1917]/90 via-[#1A1917]/20 to-transparent z-10" />
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-50" />
               <div className="relative z-20">
                 <div className="flex items-center space-x-5 mb-4">
                   <div className="w-16 h-16 rounded-full bg-[#C5A028] flex items-center justify-center shadow-lg border-2 border-white/20">
                     <span className="text-white font-display font-black text-xl">15+</span>
                   </div>
                   <div className="text-white">
                     <p className="font-display font-bold text-xl leading-tight">Years of</p>
                     <p className="text-[#C5A028] text-sm tracking-[0.2em] font-bold uppercase mt-1">Excellence</p>
                   </div>
                 </div>
               </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
