import Hero from '@/components/Hero';
import Resume from '@/components/Resume';
import Projects from '@/components/Projects';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import { education, objective, skills, internships, certificates, workshops } from '@/lib/resume-data';

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      <Hero />
      <Resume
        education={education}
        objective={objective}
        skills={skills}
        internships={internships}
        certificates={certificates}
        workshops={workshops}
      />
      <Projects />
      <Blog />
      <Contact />
    </main>
  );
}
