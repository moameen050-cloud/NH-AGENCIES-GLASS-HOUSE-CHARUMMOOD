import { CheckCircle2 } from 'lucide-react';
import { businessData } from '../data';
import { motion } from 'motion/react';

const features = [
  'Local expertise in Chunakkara & surrounding areas',
  'Premium architectural-grade materials',
  'Precise measurements & custom fabrication',
  'Professional, flawless installation',
];

export default function Trust() {
  return (
    <section className="bg-white py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-[800px] h-[800px] bg-gradient-to-tl from-[#F7F4EC] to-transparent rounded-full pointer-events-none translate-x-1/4 translate-y-1/4" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
               <div className="w-20 h-1 bg-[#C5A028] mb-8" />
               <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-[#1A1917] mb-6 leading-[1.1]">
                 Why Choose<br/>
                 <span className="text-gradient-gold">{businessData.shortName}?</span>
               </h2>
               <p className="text-xl text-[#6B6658] mb-10 leading-relaxed max-w-2xl font-light">
                 We bring precision and reliability to every project, merging aesthetic vision with structural integrity for commercial facades and residential interiors.
               </p>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                 {features.map((feature, index) => (
                   <motion.div 
                     key={feature} 
                     initial={{ opacity: 0, y: 10 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: 0.2 + index * 0.1 }}
                     className="flex items-start gap-4"
                   >
                     <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-[#F7F4EC] flex items-center justify-center border border-[#E8E2D1]">
                       <CheckCircle2 className="h-4 w-4 text-[#C5A028]" />
                     </div>
                     <span className="text-base text-[#33312C] font-medium">{feature}</span>
                   </motion.div>
                 ))}
               </div>
            </motion.div>
          </div>
          
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl border-4 border-white bg-[#1A1917] p-10 shadow-2xl overflow-hidden z-20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#C5A028]/10 to-transparent pointer-events-none" />
              <h3 className="text-3xl font-display font-bold text-white mb-4">Our Commitment</h3>
              <p className="text-[#E8E2D1] text-lg leading-relaxed mb-10 font-light">
                Your satisfaction is our foundation. We work closely with our clients to ensure every specification is met with the highest standard of quality and safety.
              </p>
              <div className="border-t border-white/20 pt-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white uppercase tracking-widest">Local Business</p>
                  <p className="text-[#C5A028] text-sm mt-1 font-medium">Serving Chunakkara</p>
                </div>
                <div className="w-14 h-14 rounded-full border-2 border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm">
                  <span className="text-white font-bold italic text-lg">NH</span>
                </div>
              </div>
            </motion.div>
            
            {/* Offset decorative block */}
            <motion.div 
              initial={{ opacity: 0, x: 20, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -bottom-10 -right-10 w-72 h-72 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center rounded-2xl border-4 border-white shadow-xl z-10 hidden sm:block"
            >
              <div className="absolute inset-0 bg-[#C5A028]/30 mix-blend-multiply rounded-xl" />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
