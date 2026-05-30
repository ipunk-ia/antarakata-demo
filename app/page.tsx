'use client';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, ArrowRight, Menu, X, Coffee } from 'lucide-react';
import Image from 'next/image';

const NAV_ITEMS = ['ROASTERY', 'JOURNAL', 'LOCATIONS', 'EVENTS'];

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <main className="min-h-screen bg-cream-100 font-sans">
      
      {/* 1. Navbar */}
      <nav 
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b-2 border-black-900 ${isScrolled ? 'bg-cream-100/90 backdrop-blur-[12px] py-4 shadow-sm' : 'bg-cream-100 py-5'}`}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[4px] border-2 border-black-900 bg-yellow-400 flex items-center justify-center text-black-900">
              <Coffee size={20} strokeWidth={2.5}/>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map((item, idx) => (
              <a 
                key={item}
                href="#"
                className={`font-mono text-[13px] font-bold text-black-900 hover:text-red-500 transition-colors tracking-widest ${idx === 0 ? 'border-b-2 border-red-500 pb-1' : ''}`}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex">
            <button className="zine-btn bg-yellow-400 text-black-900 h-10 px-6 font-mono font-bold text-[13px] tracking-widest border-2 border-black-900 rounded-[4px]">
              JOIN THE CLUB
            </button>
          </div>

          <button 
            className="md:hidden w-11 h-11 flex items-center justify-center text-black-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-cream-100 border-b-2 border-black-900 p-6 flex flex-col gap-6">
            {NAV_ITEMS.map((item) => (
              <a key={item} href="#" className="font-mono text-left text-lg font-bold text-black-900 tracking-widest">
                {item}
              </a>
            ))}
            <button className="bg-yellow-400 text-black-900 h-12 px-6 font-mono font-bold border-2 border-black-900 rounded-[4px] mt-4 zine-btn">
              JOIN THE CLUB
            </button>
          </div>
        )}
      </nav>

      {/* 2. Hero */}
      <section className="relative min-h-screen pt-24 pb-20 flex items-center overflow-hidden bg-black-800 border-b-4 border-black-900 z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,_rgba(255,207,33,0.15)_0%,_transparent_55%)] pointer-events-none"></div>
        <div className="absolute inset-0 grain-overlay"></div>
        
        <div className="max-w-[1280px] w-full mx-auto px-6 relative z-10 flex flex-col md:flex-row justify-between items-center gap-12 pt-10">
          <motion.div 
            className="w-full md:w-[60%] flex flex-col"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              variants={fadeUpVariant}
              className="font-display font-extrabold text-[56px] md:text-[80px] text-cream-100 leading-[1.0] tracking-[-0.02em] mb-6 drop-shadow-md"
            >
              The Survival Kit.
            </motion.h1>
            
            <motion.p 
              variants={fadeUpVariant}
              className="font-display font-bold text-[24px] md:text-[32px] text-cream-100 leading-[1.2] max-w-[560px] mb-10 drop-shadow-sm"
            >
              Tempat nongkrong terbaik Semarang. Where specialty coffee meets street culture.
            </motion.p>
            
            <motion.div variants={fadeUpVariant} className="flex flex-wrap gap-4">
              <button className="zine-btn bg-red-500 text-cream-100 h-12 px-8 font-mono font-bold text-[14px] uppercase tracking-widest border-2 border-black-900 rounded-[4px]">
                EXPLORE MENU
              </button>
              <button className="zine-btn bg-cream-100 text-black-900 h-12 px-8 font-mono font-bold text-[14px] uppercase tracking-widest border-2 border-black-900 rounded-[4px]">
                FIND US
              </button>
            </motion.div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: 50, rotate: 2 }}
             animate={{ opacity: 1, x: 0, rotate: 0 }}
             transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
             className="w-full md:w-[40%] flex justify-center md:justify-end"
          >
            <div className="relative w-full max-w-[440px] aspect-square rounded-[8px] border-[3px] border-black-900 bg-black-800 overflow-hidden shadow-[8px_8px_0px_0px_#1e1b16]">
              <Image 
                src="https://picsum.photos/seed/coffee/800/800" 
                alt="Coffee Pour Over" 
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
                unoptimized
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Middle Banner */}
      <section className="bg-yellow-400 py-16 px-6 border-b-4 border-black-900 text-center relative z-20">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.h2 variants={fadeUpVariant} className="font-display font-extrabold text-[40px] md:text-[56px] text-black-900 leading-[1.0] mb-8 tracking-[-0.02em]">
            COFFEE. FOOD. CULTURE.
          </motion.h2>
          
          <motion.div variants={fadeUpVariant} className="flex flex-wrap justify-center gap-4 w-full">
            {['A. YANI: 07:00 - 23:00', 'TUGUMUDA: 24 HOURS', 'MAJAPAHIT: 08:00 - 24:00'].map((branch) => (
              <div key={branch} className="bg-cream-100 text-black-900 text-[13px] font-mono font-bold px-5 py-2.5 rounded-[4px] border-2 border-black-900 shadow-[2px_2px_0px_0px_#1e1b16]">
                {branch}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* 4. Menu Highlights - Zine Grid */}
      <section className="py-24 px-6 relative z-10 bg-cream-100">
        <div className="absolute inset-0 grain-overlay opacity-[0.05]"></div>
        <div className="max-w-[1280px] mx-auto">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div variants={fadeUpVariant} className="mb-12">
               <h2 className="font-display font-extrabold text-[40px] md:text-[48px] text-black-900 leading-[1.1] inline-block border-b-4 border-black-900 pb-2">
                MENU ANDALAN
               </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Large Card */}
              <motion.div variants={fadeUpVariant} className="md:col-span-8 group relative border-[3px] border-black-900 rounded-[4px] bg-black-800 overflow-hidden cursor-pointer zine-card-hover min-h-[400px]">
                <Image 
                  src="https://picsum.photos/seed/furikake/1000/800" 
                  alt="Furikake Bowl" 
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black-900/95 via-transparent to-transparent p-8 flex flex-col justify-end">
                  <div>
                    <span className="inline-block bg-yellow-400 text-black-900 font-mono font-bold text-[11px] px-3 py-1 border-2 border-black-900 rounded-[2px] mb-3 z-[2] relative shadow-[2px_2px_0px_0px_#1e1b16]">BEST SELLER</span>
                    <h3 className="font-display font-bold text-[32px] md:text-[40px] text-cream-100 leading-none shadow-black drop-shadow-md">FURIKAKE BOWL</h3>
                  </div>
                </div>
              </motion.div>

              {/* Small Cards Column */}
              <div className="md:col-span-4 grid grid-cols-1 gap-6">
                <motion.div variants={fadeUpVariant} className="relative border-[3px] border-black-900 rounded-[4px] bg-red-500 text-cream-100 p-8 flex flex-col justify-between cursor-pointer zine-card-hover min-h-[190px]">
                   <h3 className="font-display font-bold text-[32px] md:text-[40px] leading-none">MEKENCIS</h3>
                   <p className="font-sans font-medium text-[15px] mt-4 drop-shadow-sm">The ultimate comfort food. Cheesy, savory, perfect.</p>
                </motion.div>
                
                <motion.div variants={fadeUpVariant} className="relative border-[3px] border-black-900 rounded-[4px] bg-black-800 overflow-hidden cursor-pointer zine-card-hover min-h-[190px]">
                   <Image 
                    src="https://picsum.photos/seed/latte/600/400" 
                    alt="Latte Art" 
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    unoptimized
                   />
                   <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="bg-cream-100 text-black-900 font-display font-extrabold text-[32px] px-4 py-2 border-2 border-black-900 rounded-[2px] rotate-[-7deg] shadow-[4px_4px_0px_0px_#1e1b16]">
                        LATTE ART
                      </div>
                   </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Atmosphere Strip */}
      <section className="bg-black-900 py-16 border-y-4 border-black-900 relative">
        <div className="absolute inset-0 grain-overlay-strong"></div>
        <div className="flex overflow-x-auto no-scrollbar gap-6 px-6 relative z-10 w-full max-w-[1440px] mx-auto">
          {[1,2,3,4,5].map((i) => (
            <div key={i} className="min-w-[260px] h-[340px] shrink-0 border-[3px] border-black-900 bg-black-800 rounded-[4px] relative overflow-hidden group cursor-pointer shadow-[4px_4px_0px_0px_rgba(255,207,33,0.2)]">
               <Image 
                  src={`https://picsum.photos/seed/cafe${i*3}/400/600`}
                  alt="Cafe atmosphere" 
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-[300ms]"
                  referrerPolicy="no-referrer"
                  unoptimized
               />
            </div>
          ))}
        </div>
      </section>

      {/* 6. Contact / Locations (Adapted to Zine) */}
      <section className="bg-cream-100 py-24 px-6">
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
          >
            <div className="mb-12">
              <motion.h2 variants={fadeUpVariant} className="font-display font-extrabold text-[40px] md:text-[48px] text-black-900 leading-none">
                3 CABANG DI SEMARANG
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'JALAN A. YANI', address: 'Jl. Ahmad Yani No. 162', bg: 'bg-black-900', text: 'text-cream-100', accent: 'bg-yellow-400' },
                { name: 'TUGUMUDA', address: 'Jl. Pemuda No. 163', bg: 'bg-yellow-400', text: 'text-black-900', accent: 'bg-cream-100' },
                { name: 'MAJAPAHIT', address: 'Jl. Majapahit No. 90', bg: 'bg-red-500', text: 'text-cream-100', accent: 'bg-yellow-400' },
              ].map((branch) => (
                <motion.div 
                  key={branch.name}
                  variants={fadeUpVariant}
                  className={`${branch.bg} ${branch.text} p-8 border-[3px] border-black-900 rounded-[4px] zine-card-hover flex flex-col h-full`}
                >
                  <div className="mb-10">
                    <h3 className="font-display font-bold text-[32px] mb-2 leading-none uppercase">{branch.name}</h3>
                    <p className="font-sans text-[16px] mb-4 opacity-90 font-medium">{branch.address}, Semarang</p>
                  </div>
                  <div className="mt-auto">
                    <button className={`zine-btn w-full h-[48px] flex items-center justify-center gap-2 border-[2px] border-black-900 ${branch.accent} text-black-900 font-mono font-bold text-[14px] rounded-[4px] shadow-[3px_3px_0px_0px_#1e1b16]`}>
                      BUKA MAPS
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. Promo Strip - Marquee */}
      <section className="bg-yellow-400 w-full overflow-hidden flex items-center py-6 border-y-4 border-black-900">
        <div className="whitespace-nowrap flex items-center gap-10 animate-[marquee_15s_linear_infinite]">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-10">
              <span className="font-display font-bold text-[48px] text-black-900 uppercase leading-none tracking-tight">BIRD PROMO</span>
              <span className="text-black-900">★</span>
              <span className="font-display font-bold text-[48px] text-black-900 uppercase leading-none tracking-tight">DISCOUNT 20%</span>
              <span className="text-black-900">★</span>
              <span className="font-display font-bold text-[48px] border-2 border-black-900 px-4 py-1 text-black-900 uppercase leading-none tracking-tight rounded-[4px]">BEFORE 10 AM</span>
              <span className="text-black-900">★</span>
            </div>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* 8. Footer */}
      <footer className="bg-black-900 pt-16 px-6 border-t-4 border-black-900">
        <div className="max-w-[1280px] mx-auto pb-8">
           <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
              <div className="lg:col-span-2">
                 <h2 className="font-display font-extrabold text-[40px] text-cream-100 mb-4 tracking-[-0.02em]">ANTARAKATA</h2>
                 <p className="font-sans text-[15px] text-cream-100/80 max-w-[320px] leading-[1.6]">
                   &copy; 2024 Antarakata Coffee Roasters. All rights reserved. Built for the culture.
                 </p>
              </div>
              <div className="lg:col-span-2 flex flex-wrap gap-x-12 gap-y-6 self-start lg:justify-end mt-2">
                 {['Privacy Policy', 'Terms of Service', 'Wholesale', 'Careers', 'Press Kit'].map(link => (
                    <a key={link} href="#" className={`font-mono text-[13px] font-bold ${link === 'Privacy Policy' ? 'text-yellow-400' : 'text-cream-100/70 hover:text-yellow-400'} transition-colors`}>{link}</a>
                 ))}
              </div>
           </div>
        </div>
      </footer>

    </main>
  );
}

