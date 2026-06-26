import { Building2, Hammer, Maximize } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'Structural Glazing & Partitions',
    description: 'High-rise facade solutions, frameless glass partitions, and structural glazing designed for modern architectural standards.',
    icon: Building2,
    colSpan: 'lg:col-span-2',
    bgClass: 'bg-[#1A1917] text-white',
    textClass: 'text-[#E8E2D1] font-light',
    iconColor: 'text-[#C5A028]',
    borderClass: 'border-[#33312C]',
  },
  {
    title: 'Aluminium Fabrication',
    description: 'Custom window frames, sliding doors, and architectural panels with premium powder-coated finishes.',
    icon: Hammer,
    colSpan: 'lg:col-span-1',
    bgClass: 'bg-white',
    textClass: 'text-[#6B6658] font-light',
    iconColor: 'text-[#C5A028]',
    borderClass: 'border-[#E8E2D1]',
  },
  {
    title: 'Bespoke Glass Interiors',
    description: 'Custom toughened glass, decorative mirrors, shower enclosures, and modern glass shelving tailored to your space.',
    icon: Maximize,
    colSpan: 'lg:col-span-3',
    bgClass: 'glass-panel',
    textClass: 'text-[#6B6658] font-light',
    iconColor: 'text-[#C5A028]',
    borderClass: 'border-white/50',
  },
];

export default function Services() {
  return (
    <section className="relative bg-[#F7F4EC] py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8E2D1] to-transparent" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-black uppercase tracking-[.2em] text-[#8C887D] mb-4"
            >
              Our Specialized Services
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-black tracking-tight text-[#1A1917]"
            >
              Architectural <span className="text-gradient-gold">Brilliance</span>
            </motion.h3>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#6B6658] max-w-md text-lg leading-relaxed lg:text-right font-light"
          >
            Specialized solutions for all your glass and aluminium needs, built to last and engineered for perfection.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`group relative overflow-hidden rounded-2xl p-8 lg:p-10 border transition-all duration-300 hover:shadow-2xl ${service.colSpan} ${service.bgClass} ${service.borderClass}`}
              >
                {/* Decorative background element */}
                <div className="absolute right-0 top-0 -mt-8 -mr-8 w-40 h-40 rounded-full bg-gradient-to-br from-[#C5A028]/10 to-transparent blur-2xl group-hover:scale-150 transition-transform duration-700" />
                
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className={`mb-8 inline-flex p-4 rounded-xl bg-black/5 backdrop-blur-md border border-white/10 ${service.iconColor}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className={`mb-4 text-2xl font-display font-bold ${service.bgClass.includes('1A1917') ? 'text-white' : 'text-[#1A1917]'}`}>
                      {service.title}
                    </h4>
                    <p className={`text-base leading-relaxed ${service.textClass}`}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
