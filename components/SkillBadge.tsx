'use client';

import { motion } from 'framer-motion';

interface SkillBadgeProps {
  skill: string;
  variant?: 'primary' | 'secondary' | 'accent';
}

export default function SkillBadge({ skill, variant = 'primary' }: SkillBadgeProps) {
  const variantStyles = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-500 text-white',
    secondary: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
    accent: 'bg-gradient-to-r from-teal-500 to-blue-500 text-white',
  };

  return (
    <motion.span
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 0.2 }}
      className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${variantStyles[variant]} shadow-md`}
    >
      {skill}
    </motion.span>
  );
}
