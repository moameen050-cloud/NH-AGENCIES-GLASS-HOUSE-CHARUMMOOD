import { Phone } from 'lucide-react';
import { businessData } from '../data';
import { motion, useScroll, useTransform } from 'motion/react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const navBackground = useTransform(scrollY, [0, 50], ['rgba(252, 250, 247, 0)', 'rgba(255, 255, 255, 0.9)']);
  const navBorder = useTransform(scrollY, [0, 50], ['rgba(232, 226, 209, 0)', 'rgba(232, 226, 209, 1)']);
  const navBackdrop = useTransform(scrollY, [0, 50], ['blur(0px)', 'blur(16px)']);
  const navPadding = useTransform(scrollY, [0, 50], ['1.5rem', '0.75rem']);

  return (
    <motion.nav 
      className="fixed top-0 z-50 w-full border-b transition-all duration-300"
      style={{
        backgroundColor: navBackground,
        borderColor: navBorder,
        backdropFilter: navBackdrop,
        WebkitBackdropFilter: navBackdrop,
      }}
    >
      <motion.div 
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        style={{ paddingTop: navPadding, paddingBottom: navPadding }}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded bg-[#C5A028] text-white font-bold italic text-lg shadow-lg">
            NH
          </div>
          <div className="flex flex-col">
            <span className="text-base font-display font-bold tracking-tight text-[#1A1917] leading-none uppercase hidden sm:block">
              {businessData.name}
            </span>
            <span className="text-base font-display font-bold tracking-tight text-[#1A1917] leading-none uppercase sm:hidden">
              {businessData.shortName}
            </span>
            <span className="text-[10px] text-[#8C887D] uppercase tracking-widest hidden sm:block mt-1.5">
              {businessData.city}, Kerala
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden sm:block text-right">
            <p className="text-[10px] text-[#8C887D] uppercase font-bold tracking-widest mb-1">Emergency Repairs</p>
            <a
              href={`tel:${businessData.phone.replace(/\\s+/g, '')}`}
              className="text-base font-display font-bold text-[#C5A028] hover:text-[#1A1917] transition-colors"
            >
              {businessData.phone}
            </a>
          </div>
          <a
            href={businessData.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1A1917] hover:bg-[#C5A028] text-white px-8 py-3 rounded text-sm font-bold uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Visit Us
          </a>
        </div>
      </motion.div>
    </motion.nav>
  );
}
