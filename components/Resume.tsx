'use client';

import AnimatedSection from './AnimatedSection';
import SkillBadge from './SkillBadge';
import { Education, SkillCategory, Certificate, Internship, Workshop } from '@/types';
import { GraduationCap, Briefcase, Award, Users } from 'lucide-react';

interface ResumeProps {
  education: Education[];
  skills: SkillCategory[];
  objective: string;
  internships: Internship[];
  certificates: Certificate[];
  workshops: Workshop[];
}

export default function Resume({
  education,
  skills,
  objective,
  internships,
  certificates,
  workshops,
}: ResumeProps) {
  return (
    <section id="resume" className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-slate-900 dark:text-slate-50">
            Resume
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
            My professional journey, skills, and achievements
          </p>
        </AnimatedSection>

        {/* Objective Statement */}
        <AnimatedSection delay={0.1}>
          <div className="mb-12 bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 md:p-8">
            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-slate-50">
              Objective
            </h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {objective}
            </p>
          </div>
        </AnimatedSection>

        {/* Education Section */}
        <AnimatedSection delay={0.2}>
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-8 h-8 text-blue-500" aria-hidden="true" />
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                Education
              </h3>
            </div>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 md:p-8 border-l-4 border-blue-500"
                >
                  <h4 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-2">
                    {edu.institution}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">
                    {edu.location}
                  </p>
                  {edu.degree && (
                    <p className="text-slate-700 dark:text-slate-300 mb-2">
                      {edu.degree}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
                    {edu.cgpa && (
                      <span className="font-medium">CGPA: {edu.cgpa}</span>
                    )}
                    {edu.percentage && (
                      <span className="font-medium">Percentage: {edu.percentage}%</span>
                    )}
                    <span>{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Skills Grid - 2 columns on desktop, 1 on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {skills.map((skillCategory, index) => (
            <AnimatedSection key={index} delay={0.3 + index * 0.1}>
              <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 md:p-8">
                <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-slate-50">
                  {skillCategory.category}
                </h3>
                <div className="flex flex-wrap gap-3" role="list" aria-label={`${skillCategory.category} skills`}>
                  {skillCategory.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} role="listitem">
                      <SkillBadge
                        skill={skill}
                        variant={
                          index % 3 === 0
                            ? 'primary'
                            : index % 3 === 1
                            ? 'secondary'
                            : 'accent'
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Internships Section */}
        {internships.length > 0 && (
          <AnimatedSection delay={0.5}>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-8 h-8 text-purple-500" aria-hidden="true" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                  Internships
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {internships.map((internship, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                  >
                    <h4 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2">
                      {internship.title}
                    </h4>
                    <p className="text-purple-600 dark:text-purple-400 font-medium mb-2">
                      {internship.company}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      {internship.period}
                    </p>
                    {internship.description && (
                      <p className="text-slate-700 dark:text-slate-300 text-sm">
                        {internship.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* Certificates Section */}
        {certificates.length > 0 && (
          <AnimatedSection delay={0.6}>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-8 h-8 text-teal-500" aria-hidden="true" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                  Certificates
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certificates.map((certificate, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-t-4 border-teal-500"
                  >
                    <h4 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2">
                      {certificate.name}
                    </h4>
                    <p className="text-teal-600 dark:text-teal-400 font-medium text-sm mb-1">
                      {certificate.issuer}
                    </p>
                    {certificate.year && (
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {certificate.year}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* Workshops Section */}
        {workshops.length > 0 && (
          <AnimatedSection delay={0.7}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-8 h-8 text-pink-500" aria-hidden="true" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                  Workshops
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {workshops.map((workshop, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                  >
                    <h4 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2">
                      {workshop.title}
                    </h4>
                    <p className="text-pink-600 dark:text-pink-400 font-medium text-sm mb-1">
                      {workshop.organization}
                    </p>
                    {workshop.period && (
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {workshop.period}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}
