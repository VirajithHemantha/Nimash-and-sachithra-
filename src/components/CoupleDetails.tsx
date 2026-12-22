import React from 'react';
import { motion } from 'motion/react';

const Person: React.FC<{ role: string; name: string; parents: string; from: number }> = ({ role, name, parents, from }) => (
  <motion.div
    initial={{ opacity: 0, x: from }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1, delay: 0.2 }}
    className="flex flex-col items-center text-center"
  >
    <span className="text-[#d28b3d] uppercase tracking-[0.2em] text-[12px] sm:text-[16px] font-bold font-sans mb-1">{role}</span>
    <h3 className="text-[#d28b3d] font-script font-normal text-[3rem] sm:text-[4.5rem] leading-tight">{name}</h3>
    <p className="text-[#333333] text-[13px] sm:text-[18px] font-sans mt-1">{parents}</p>
  </motion.div>
);

export const CoupleDetails: React.FC = () => {
  return (
    <section className="w-full flex justify-center overflow-hidden py-16 sm:py-24 px-8">
      <div className="w-full max-w-[864px] flex flex-col items-center gap-6 sm:gap-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-[#d28b3d] uppercase tracking-[0.3em] text-[16px] sm:text-[22px] font-semibold font-sans"
        >
          The Protagonists
        </motion.span>

        <Person role="The Groom" name="Thenuka" parents="Beloved son of Mr. & Mrs. Rajapaksha" from={-30} />

        <motion.img
          src="/couple/standing.webp"
          alt="Sanuri and Thenuka"
          loading="lazy"
          className="w-[70%] max-w-[380px] object-contain"
          style={{ filter: 'drop-shadow(0 14px 20px rgba(120,80,30,0.25))' }}
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />

        <Person role="The Bride" name="Sanuri" parents="Beloved daughter of Mr. & Mrs. Rathnayake" from={30} />
      </div>
    </section>
  );
};
