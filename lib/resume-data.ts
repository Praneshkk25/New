import { Education, SkillCategory, Certificate, Internship, Workshop } from '@/types';

export const education: Education[] = [
  {
    institution: 'Sona College of Technology',
    location: 'Salem, Tamil Nadu',
    degree: 'Bachelor of Engineering in Computer Science',
    cgpa: 8.5,
    period: '2021 - 2025',
  },
  {
    institution: 'Sri Sarada Matriculation Higher Secondary School',
    location: 'Salem, Tamil Nadu',
    percentage: 85,
    period: '2019 - 2021',
  },
];

export const objective = `Aspiring frontend developer with a strong foundation in modern web technologies including React, Next.js, and TypeScript. Passionate about creating intuitive, accessible, and performant user interfaces. Seeking opportunities to leverage my skills in data analytics, machine learning, and web development to build innovative solutions that make a positive impact.`;

export const areasOfInterest: SkillCategory = {
  category: 'Areas of Interest',
  skills: ['Data Analytics', 'Machine Learning', 'Web Development', 'App Development'],
};

export const softSkills: SkillCategory = {
  category: 'Soft Skills',
  skills: ['Communication', 'Problem Solving', 'Critical Thinking'],
};

export const skills: SkillCategory[] = [areasOfInterest, softSkills];

export const internships: Internship[] = [
  {
    title: 'Internship in Java',
    company: 'Imagecon',
    period: '2023',
    description: 'Gained hands-on experience in Java programming, object-oriented design, and software development best practices.',
  },
];

export const certificates: Certificate[] = [
  {
    name: 'Python Foundation',
    issuer: 'Infosys',
    year: '2023',
  },
  {
    name: 'Java Foundation',
    issuer: 'Infosys',
    year: '2023',
  },
  {
    name: 'Design Thinking',
    issuer: 'NPTEL',
    year: '2023',
  },
  {
    name: 'Programming in Java',
    issuer: 'NPTEL',
    year: '2023',
  },
  {
    name: 'HTML/CSS/JavaScript',
    issuer: 'Infosys',
    year: '2024',
  },
  {
    name: 'HTML/CSS5/JavaScript',
    issuer: 'Programming Hub',
    year: '2024',
  },
];

export const workshops: Workshop[] = [
  {
    title: 'Workshop on Python',
    organization: 'IMAGECON',
    period: '2023',
  },
];
