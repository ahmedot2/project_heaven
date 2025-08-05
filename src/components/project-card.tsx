"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

const imageVariants = {
  hidden: { x: '-100%', opacity: 0 },
  visible: { 
    x: '0%', 
    opacity: 1,
    transition: { duration: 1.2, ease: [0.6, 0.01, -0.05, 0.9] } 
  },
};

const textVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: { 
    x: '0%', 
    opacity: 1,
    transition: { duration: 1.2, ease: [0.6, 0.01, -0.05, 0.9], delay: 0.2 } 
  },
};

export function ProjectCard({ title, description, imageUrl, imageHint }: ProjectCardProps) {
  return (
    <div className="relative h-screen w-full flex overflow-hidden bg-black text-white">
      <motion.div 
        className="w-1/2 h-full relative"
        variants={imageVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <Image
          src={imageUrl}
          alt={title}
          data-ai-hint={imageHint}
          fill
          className="object-cover"
        />
      </motion.div>
      <motion.div 
        className="w-1/2 h-full flex flex-col justify-center items-center text-center p-8 md:p-16"
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <h2 className="font-headline text-4xl md:text-6xl font-black uppercase tracking-tighter text-balance">
          {title}
        </h2>
        <p 
          className="mt-4 text-lg md:text-xl text-white/70 max-w-md"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </motion.div>
    </div>
  );
}
