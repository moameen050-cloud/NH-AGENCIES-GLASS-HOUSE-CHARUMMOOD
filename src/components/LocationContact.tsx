import { MapPin, Phone, MessageCircle, Clock, ArrowRight } from 'lucide-react';
import { businessData } from '../data';
import { motion } from 'motion/react';

export default function LocationContact() {
  return (
    <section className="bg-[#1A1917] py-24 sm:py-32 relative overflow-hidden">
      {/* Dark theme for high contrast */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-overlay" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#C5A028]/10 to-transparent blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Location & Hours */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-white mb-12">
                Visit Our <span className="text-[#C5A028]">Studio</span>
              </h2>
              
              <div className="space-y-10">
                <div className="flex gap-6 items-start group">
                  <div className="mt-1 bg-white/5 p-4 border border-white/10 shadow-sm rounded-xl transition-colors group-hover:border-[#C5A028]/50">
                    <MapPin className="h-6 w-6 text-[#C5A028]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Location</h3>
                    <p className="text-base text-[#E8E2D1] leading-relaxed max-w-sm font-light">
                      {businessData.address}
                    </p>
                    <a 
                      href={businessData.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-[#C5A028] hover:text-white transition-colors uppercase tracking-wider"
                    >
                      Get Directions <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="mt-1 bg-white/5 p-4 border border-white/10 shadow-sm rounded-xl transition-colors group-hover:border-[#C5A028]/50">
                    <Clock className="h-6 w-6 text-[#C5A028]" />
                  </div>
                  <div className="w-full max-w-sm">
                    <h3 className="text-xl font-bold text-white mb-4">Business Hours</h3>
                    <div className="space-y-3">
                      {businessData.hours.map((schedule) => (
                        <div key={schedule.day} className="flex justify-between text-base border-b border-white/5 pb-2 last:border-0 last:pb-0">
                          <span className="text-[#E8E2D1] font-light">{schedule.day}</span>
                          <span className={schedule.time === 'Closed' ? 'text-white/30' : 'text-white font-medium'}>
                            {schedule.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Actions */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel-dark rounded-3xl p-10 sm:p-12 flex flex-col justify-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A028] blur-[100px] opacity-20 pointer-events-none" />
            
            <h2 className="text-3xl font-display font-bold tracking-tight text-white mb-4 relative z-10">
              Ready for your next project?
            </h2>
            <p className="text-[#E8E2D1] text-lg mb-10 font-light relative z-10">
              Contact us today for a precise quote or to discuss your architectural requirements.
            </p>
            
            <div className="space-y-4 relative z-10">
              <a
                href={`tel:${businessData.phone.replace(/\\s+/g, '')}`}
                className="group flex items-center justify-center gap-3 w-full rounded-xl bg-[#C5A028] px-8 py-5 text-sm font-bold text-[#1A1917] uppercase tracking-wide transition-all hover:bg-white focus:outline-none"
              >
                <Phone className="h-5 w-5 transition-transform group-hover:scale-110" />
                Call {businessData.phone}
              </a>
              
              <a
                href={businessData.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 w-full rounded-xl border border-white/20 bg-transparent px-8 py-5 text-sm font-bold text-white transition-all hover:bg-white/10 hover:border-white/40 uppercase tracking-wide focus:outline-none"
              >
                <MessageCircle className="h-5 w-5 text-green-400 group-hover:text-green-300 transition-colors" />
                Message on WhatsApp
              </a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
