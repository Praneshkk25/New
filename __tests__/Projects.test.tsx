import { render, screen } from '@testing-library/react';
import Projects from '@/components/Projects';
import { projects } from '@/lib/projects-data';

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  useReducedMotion: () => false,
}));

describe('Projects Component', () => {
  it('renders the projects section with heading', () => {
    render(<Projects />);
    
    expect(screen.getByText('Featured Projects')).toBeInTheDocument();
    expect(screen.getByText(/A showcase of my work/i)).toBeInTheDocument();
  });

  it('renders all 6 project cards', () => {
    render(<Projects />);
    
    // Check that all project titles are rendered
    projects.forEach((project) => {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    });
  });

  it('displays project descriptions', () => {
    render(<Projects />);
    
    // Check that at least one project description is rendered
    const firstProject = projects[0];
    expect(screen.getByText(firstProject.description)).toBeInTheDocument();
  });

  it('displays technology badges for each project', () => {
    render(<Projects />);
    
    // Check that technologies from the first project are displayed
    const firstProject = projects[0];
    firstProject.technologies.forEach((tech) => {
      const elements = screen.getAllByText(tech);
      expect(elements.length).toBeGreaterThan(0);
    });
  });

  it('displays key features for each project', () => {
    render(<Projects />);
    
    // Check that features from the first project are displayed (first 3)
    const firstProject = projects[0];
    firstProject.features.slice(0, 3).forEach((feature) => {
      expect(screen.getByText(feature)).toBeInTheDocument();
    });
  });

  it('applies correct grid layout classes', () => {
    const { container } = render(<Projects />);
    
    // Check for responsive grid classes
    const gridContainer = container.querySelector('.grid');
    expect(gridContainer).toHaveClass('grid-cols-1');
    expect(gridContainer).toHaveClass('md:grid-cols-2');
    expect(gridContainer).toHaveClass('lg:grid-cols-3');
  });

  it('renders project cards with proper structure', () => {
    const { container } = render(<Projects />);
    
    // Check that project cards have the expected structure
    const projectCards = container.querySelectorAll('.group');
    expect(projectCards.length).toBe(projects.length);
  });
});
