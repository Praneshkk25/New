'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-label="Hero section">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 animate-gradient-shift" aria-hidden="true" />
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/10" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        {/* Profile Image with Animated Border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ 
            duration: 0.8, 
            delay: 0.2,
            type: "spring",
            stiffness: 100
          }}
          className="relative w-40 h-40 md:w-48 md:h-48 mx-auto mb-8"
        >
          {/* Animated rotating gradient border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 p-1"
            aria-hidden="true"
          >
            <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500" />
          </motion.div>

          {/* Floating animation with profile image */}
          <motion.div
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute inset-1 rounded-full overflow-hidden bg-white/10 backdrop-blur-sm"
          >
            <Image
              src="/images/WhatsApp Image 2026-02-12 at 11.20.55 PM.jpeg"
              alt="Vaishnavi Mahendran - Frontend Developer"
              fill
              sizes="(max-width: 768px) 160px, 192px"
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Pulsing glow effect */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute inset-0 rounded-full bg-white/20 blur-xl -z-10"
            aria-hidden="true"
          />
        </motion.div>

        {/* Name - fade in from top */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-5xl md:text-7xl font-bold mb-4"
        >
          Vaishnavi Mahendran
        </motion.h1>

        {/* Title - fade in */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-2xl md:text-4xl font-semibold mb-6"
        >
          Frontend Developer
        </motion.h2>

        {/* Description - fade in from bottom */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Aspiring frontend developer passionate about creating beautiful, 
          accessible, and performant web experiences with modern technologies.
        </motion.p>

        {/* CTA Buttons - staggered fade in with 44px touch targets */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            onClick={() => scrollToSection('resume')}
            className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 touch-manipulation focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-purple-600"
            style={{ minHeight: '44px' }}
            aria-label="View resume section"
          >
            View Resume
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2 }}
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 hover:scale-105 transition-all duration-200 touch-manipulation focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-purple-600"
            style={{ minHeight: '44px' }}
            aria-label="Go to contact section"
          >
            Contact Me
          </motion.button>
        </div>
      </div>
    </section>
  );
}
