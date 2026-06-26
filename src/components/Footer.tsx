import { businessData } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#1A1917] pt-24 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full translate-y-1/2 opacity-[0.02] pointer-events-none flex justify-center">
        <h1 className="text-[18vw] font-display font-black text-white whitespace-nowrap leading-none">
          {businessData.shortName.toUpperCase()}
        </h1>
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded bg-[#C5A028] text-[#1A1917] font-bold italic text-2xl mb-6">
              NH
            </div>
            <p className="text-white font-display font-bold text-2xl mb-4">{businessData.name}</p>
            <p className="text-[#E8E2D1] font-light max-w-md text-lg leading-relaxed">Premium glass and aluminium solutions built on precision, quality, and trust in {businessData.city}.</p>
          </div>
          <div className="flex flex-col md:items-end justify-center space-y-4">
             <p className="text-[#8C887D] text-xs font-bold uppercase tracking-[0.2em] mb-2">Direct Contact</p>
             <a href={`tel:${businessData.phone.replace(/\\s+/g, '')}`} className="text-[#C5A028] hover:text-white transition-colors text-3xl font-display font-bold">
               {businessData.phone}
             </a>
             <a href={businessData.whatsappLink} className="text-white hover:text-[#C5A028] transition-colors uppercase tracking-[0.15em] text-sm font-bold">
               WhatsApp Us
             </a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-[11px] text-[#E8E2D1] opacity-60 font-medium tracking-widest uppercase">
            © {currentYear} {businessData.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-[#E8E2D1] opacity-60 font-medium tracking-widest uppercase">
            {businessData.city}, Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
