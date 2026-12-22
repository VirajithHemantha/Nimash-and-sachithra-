import React from 'react';
import { motion } from 'motion/react';
import { CalendarDays, Clock, MapPin } from 'lucide-react';

export const SacredUnion: React.FC = () => {
  return (
    <div className="w-full flex justify-center overflow-hidden">
      <div 
        className="relative w-full max-w-[862px] min-h-[calc(100vw*1824/862)] sm:min-h-[1824px] pt-[30vw] sm:pt-[260px] pb-[22vw] sm:pb-[200px]"
      >
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative w-full text-center flex flex-col items-center px-[5%] sm:px-[10%]"
        >
          <motion.img
            src="/couple/seated.webp"
            alt="Sanuri and Thenuka seated together"
            loading="lazy"
            className="w-[58%] sm:w-[52%] max-w-[420px] -mb-2 sm:-mb-4 object-contain"
            style={{ filter: 'drop-shadow(0 14px 20px rgba(120,80,30,0.25))' }}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          <div className="flex items-center gap-2 w-32 sm:w-48 mb-4 sm:mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d28b3d]" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#d28b3d]" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d28b3d]" />
          </div>
          <p className="text-[#1a1005] font-serif text-[12px] sm:text-[18px] md:text-[22px] leading-[1.6] sm:leading-[1.8] max-w-[95%] sm:max-w-[85%] mx-auto mb-4 sm:mb-12 drop-shadow-sm">
            Request the Honor of Your Presence<br/>
            At the Celebration of the Marriage of their beloved children<br/>
            <span className="font-semibold text-[14px] sm:text-2xl mt-1 sm:mt-2 block">Sanuri & Thenuka</span>
          </p>

          <div className="flex flex-col gap-4 sm:gap-10 w-full max-w-[95%] sm:max-w-[80%] mx-auto items-center text-center bg-white/60 sm:bg-white/40 backdrop-blur-md p-5 sm:p-16 rounded-[2rem] sm:rounded-[3rem] border border-white/50 shadow-[0_10px_40px_rgba(0,0,0,0.1)] mt-2 sm:mt-[5%]">
            <div className="flex flex-col items-center gap-1 sm:gap-3 w-full">
              <CalendarDays className="w-6 h-6 sm:w-12 sm:h-12 text-[#3b2a1a] mb-0 sm:mb-2" strokeWidth={1.5} />
              <span className="text-[#333333] tracking-[0.1em] text-[14px] sm:text-[26px] md:text-[32px] font-semibold font-serif leading-tight">Sunday, August 15</span>
              <span className="text-[#d28b3d] tracking-[0.05em] text-[10px] sm:text-[16px] md:text-[20px] font-sans">The Year Two Thousand Twenty Six</span>
            </div>

            <div className="w-16 sm:w-24 h-[1px] bg-[#d28b3d]/40" />

            <div className="flex flex-col items-center gap-1 sm:gap-3 w-full">
              <Clock className="w-6 h-6 sm:w-12 sm:h-12 text-[#3b2a1a] mb-0 sm:mb-2" strokeWidth={1.5} />
              <span className="text-[#333333] tracking-[0.1em] text-[14px] sm:text-[26px] md:text-[32px] font-semibold font-serif leading-tight">10:00 AM - 04:00 PM</span>
              <span className="text-[#d28b3d] tracking-[0.05em] text-[10px] sm:text-[16px] md:text-[20px] font-sans leading-snug">
                The Poruwa Ceremony will be held at 10:20 AM
              </span>
            </div>

            <div className="w-16 sm:w-24 h-[1px] bg-[#d28b3d]/40" />

            <div className="flex flex-col items-center gap-1 sm:gap-3 w-full">
              <MapPin className="w-6 h-6 sm:w-12 sm:h-12 text-[#3b2a1a] mb-0 sm:mb-2" strokeWidth={1.5} />
              <span className="text-[#333333] tracking-[0.1em] text-[14px] sm:text-[26px] md:text-[32px] font-semibold font-serif leading-tight">The Kingsbury</span>
              <span className="text-[#d28b3d] tracking-[0.05em] text-[10px] sm:text-[16px] md:text-[20px] font-sans leading-tight">Colombo</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
