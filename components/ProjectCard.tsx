'use client';

import { Project } from '@/types';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const getTechnologyColor = (tech: string): string => {
    const techLower = tech.toLowerCase();
    if (techLower.includes('react') || techLower.includes('next')) return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
    if (techLower.includes('python') || techLower.includes('flask')) return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
    if (techLower.includes('typescript') || techLower.includes('javascript')) return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
    if (techLower.includes('machine learning') || techLower.includes('tensorflow') || techLower.includes('ml')) return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
    if (techLower.includes('node') || techLower.includes('express')) return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300';
    if (techLower.includes('database') || techLower.includes('mongodb') || techLower.includes('sql')) return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300';
    return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
  };

  return (
    <article className="group bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-2">
      {project.image && (
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-500/10 to-purple-500/10" role="img" aria-label={`${project.title} project preview`}>
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <span className="text-sm">Project Image</span>
          </div>
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Key Features:</h4>
          <ul className="space-y-1" aria-label="Project features">
            {project.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                <span className="text-blue-500 mr-2" aria-hidden="true">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Technologies:</h4>
          <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-transform hover:scale-105 ${getTechnologyColor(tech)}`}
                role="listitem"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(project.demoUrl || project.repoUrl) && (
          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-sm"
                aria-label={`View live demo of ${project.title}`}
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-sm"
                aria-label={`View source code repository for ${project.title}`}
              >
                <Github size={16} aria-hidden="true" />
                <span>Repository</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
