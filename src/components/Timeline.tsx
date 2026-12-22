import React from 'react';
import { motion } from 'motion/react';
import { CakeSlice, CarFront, Flame, Flower2, Heart, Music, Utensils, Wine } from 'lucide-react';

export const events = [
  { time: '9:00 AM', title: 'Guest Arrival', icon: Heart, desc: 'Welcoming our loved ones to Lavenro Garden Hotel' },
  { time: '9:50 AM', title: 'Poruwa Ceremony', icon: Flower2, desc: 'The traditional exchange of vows' },
  { time: '10:30 AM', title: 'Oil Lamp and Sashrika Table', icon: Flame, desc: 'Lighting the oil lamp together' },
  { time: '11:30 AM', title: 'Bar Opening', icon: Wine, desc: 'Join us for a drink' },
  { time: '12:00 PM', title: 'Buffet Opening', icon: Utensils, desc: 'Lunch is served' },
  { time: '1:45 PM', title: 'Cake Cutting and Champagne Toast', icon: CakeSlice, desc: 'Raising a glass to the new couple' },
  { time: '2:30 PM', title: 'Dancing Floor', icon: Music, desc: 'Come and dance with us' },
  { time: '4:00 PM', title: 'Going Away', icon: CarFront, desc: 'Sending the newlyweds off with love' },
];

export const Timeline: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="text-center mb-20">
        <span className="text-brand-gold-deep uppercase tracking-[0.4em] text-[10px] font-medium mb-4 block">
          The Day's Flow
        </span>
        <h2 className="text-5xl font-display text-stone-800 tracking-tight">Wedding Timeline</h2>
        <div className="w-12 h-px bg-brand-gold/30 mx-auto mt-6" />
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-gold/20 to-transparent" />

        <div className="space-y-24">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Time */}
              <div className={`flex-1 text-center ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <span className="text-2xl font-serif text-brand-gold italic">{event.time}</span>
              </div>

              {/* Icon Node */}
              <div className="relative z-10 w-12 h-12 rounded-full bg-white border border-brand-gold/30 flex items-center justify-center shadow-xl">
                <event.icon className="w-5 h-5 text-brand-gold" />
              </div>

              {/* Content */}
              <div className={`flex-1 text-center ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                <h4 className="text-xl font-display text-stone-800 mb-1">{event.title}</h4>
                <p className="text-stone-400 text-sm leading-relaxed">{event.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
