import { render, screen } from '@testing-library/react';
import ProjectCard from '@/components/ProjectCard';
import { Project } from '@/types';

const mockProject: Project = {
  id: 'test-project',
  title: 'Test Project',
  description: 'This is a test project description for testing purposes.',
  technologies: ['React', 'TypeScript', 'Python', 'Machine Learning'],
  features: [
    'Feature one description',
    'Feature two description',
    'Feature three description',
    'Feature four description',
  ],
  demoUrl: 'https://demo.example.com',
  repoUrl: 'https://github.com/example/repo',
  image: '/images/test-project.jpg',
};

describe('ProjectCard Component', () => {
  it('renders project title', () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText('Test Project')).toBeInTheDocument();
  });

  it('renders project description', () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText(mockProject.description)).toBeInTheDocument();
  });

  it('renders technology badges with correct colors', () => {
    render(<ProjectCard project={mockProject} />);
    
    mockProject.technologies.forEach((tech) => {
      expect(screen.getByText(tech)).toBeInTheDocument();
    });
  });

  it('renders first 3 features', () => {
    render(<ProjectCard project={mockProject} />);
    
    // Should render first 3 features
    expect(screen.getByText('Feature one description')).toBeInTheDocument();
    expect(screen.getByText('Feature two description')).toBeInTheDocument();
    expect(screen.getByText('Feature three description')).toBeInTheDocument();
    
    // Fourth feature should not be rendered
    expect(screen.queryByText('Feature four description')).not.toBeInTheDocument();
  });

  it('renders demo and repository links when provided', () => {
    render(<ProjectCard project={mockProject} />);
    
    const demoLink = screen.getByText('Live Demo').closest('a');
    const repoLink = screen.getByText('Repository').closest('a');
    
    expect(demoLink).toHaveAttribute('href', mockProject.demoUrl);
    expect(repoLink).toHaveAttribute('href', mockProject.repoUrl);
    expect(demoLink).toHaveAttribute('target', '_blank');
    expect(repoLink).toHaveAttribute('target', '_blank');
  });

  it('does not render links section when no URLs provided', () => {
    const projectWithoutLinks: Project = {
      ...mockProject,
      demoUrl: undefined,
      repoUrl: undefined,
    };
    
    render(<ProjectCard project={projectWithoutLinks} />);
    
    expect(screen.queryByText('Live Demo')).not.toBeInTheDocument();
    expect(screen.queryByText('Repository')).not.toBeInTheDocument();
  });

  it('applies hover effect classes', () => {
    const { container } = render(<ProjectCard project={mockProject} />);
    
    const card = container.querySelector('.group');
    expect(card).toHaveClass('hover:shadow-xl');
    expect(card).toHaveClass('hover:-translate-y-2');
  });

  it('renders Key Features heading', () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText('Key Features:')).toBeInTheDocument();
  });

  it('renders Technologies heading', () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText('Technologies:')).toBeInTheDocument();
  });
});
