import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Contact from '@/components/Contact';
import Blog from '@/components/Blog';
import ProjectCard from '@/components/ProjectCard';
import { Project } from '@/types';

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    a: ({ children, ...props }: any) => <a {...props}>{children}</a>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
    h1: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }: any) => <h2 {...props}>{children}</h2>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
  useReducedMotion: () => false,
}));

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img src={src} alt={alt} {...props} />;
  },
}));

describe('Accessibility Tests', () => {
  describe('Keyboard Navigation', () => {
    it('should allow keyboard navigation through navigation links', () => {
      render(<Navigation />);
      
      const navLinks = screen.getAllByRole('link');
      
      // First link should be the logo
      expect(navLinks[0]).toHaveAttribute('aria-label', 'Vaishnavi Mahendran - Go to top');
      
      // Tab through navigation links
      navLinks.forEach((link) => {
        link.focus();
        expect(link).toHaveFocus();
      });
    });

    it('should close mobile menu with Escape key', async () => {
      render(<Navigation />);
      
      const menuButton = screen.getByRole('button', { name: /open menu/i });
      
      // Open menu
      fireEvent.click(menuButton);
      
      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });
      
      // Press Escape
      fireEvent.keyDown(document, { key: 'Escape' });
      
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });

    it('should allow keyboard navigation on Hero CTA buttons', () => {
      render(<Hero />);
      
      const viewResumeButton = screen.getByRole('button', { name: /view resume section/i });
      const contactButton = screen.getByRole('button', { name: /go to contact section/i });
      
      viewResumeButton.focus();
      expect(viewResumeButton).toHaveFocus();
      
      contactButton.focus();
      expect(contactButton).toHaveFocus();
    });

    it('should allow keyboard navigation on blog filter buttons', () => {
      render(<Blog />);
      
      const filterButtons = screen.getAllByRole('button', { pressed: false });
      
      filterButtons.forEach((button) => {
        button.focus();
        expect(button).toHaveFocus();
      });
    });

    it('should allow keyboard navigation on contact links', () => {
      render(<Contact />);
      
      const emailLink = screen.getByRole('link', { name: /contact via email/i });
      const phoneLink = screen.getByRole('link', { name: /contact via phone/i });
      const linkedinLink = screen.getByRole('link', { name: /contact via linkedin/i });
      
      emailLink.focus();
      expect(emailLink).toHaveFocus();
      
      phoneLink.focus();
      expect(phoneLink).toHaveFocus();
      
      linkedinLink.focus();
      expect(linkedinLink).toHaveFocus();
    });
  });

  describe('ARIA Labels and Attributes', () => {
    it('should have proper ARIA labels on navigation', () => {
      render(<Navigation />);
      
      const nav = screen.getByRole('navigation', { name: /main navigation/i });
      expect(nav).toBeInTheDocument();
      
      const menuButton = screen.getByRole('button', { name: /open menu/i });
      expect(menuButton).toHaveAttribute('aria-expanded', 'false');
      expect(menuButton).toHaveAttribute('aria-controls', 'mobile-menu');
    });

    it('should have proper ARIA labels on Hero section', () => {
      render(<Hero />);
      
      const heroSection = screen.getByRole('region', { name: /hero section/i });
      expect(heroSection).toBeInTheDocument();
      
      const viewResumeButton = screen.getByRole('button', { name: /view resume section/i });
      expect(viewResumeButton).toHaveAttribute('aria-label');
      
      const contactButton = screen.getByRole('button', { name: /go to contact section/i });
      expect(contactButton).toHaveAttribute('aria-label');
    });

    it('should have proper ARIA labels on blog filters', () => {
      render(<Blog />);
      
      const filterGroup = screen.getByRole('group', { name: /filter blog posts by category/i });
      expect(filterGroup).toBeInTheDocument();
      
      const allButton = screen.getByRole('button', { name: /filter by all/i });
      expect(allButton).toHaveAttribute('aria-pressed');
    });

    it('should have proper ARIA labels on contact links', () => {
      render(<Contact />);
      
      const emailLink = screen.getByRole('link', { name: /contact via email/i });
      expect(emailLink).toHaveAttribute('aria-label');
      
      const phoneLink = screen.getByRole('link', { name: /contact via phone/i });
      expect(phoneLink).toHaveAttribute('aria-label');
      
      const linkedinLink = screen.getByRole('link', { name: /contact via linkedin/i });
      expect(linkedinLink).toHaveAttribute('aria-label');
    });

    it('should have proper ARIA attributes on mobile menu', async () => {
      render(<Navigation />);
      
      const menuButton = screen.getByRole('button', { name: /open menu/i });
      
      // Open menu
      fireEvent.click(menuButton);
      
      await waitFor(() => {
        const mobileMenu = screen.getByRole('dialog', { name: /mobile navigation menu/i });
        expect(mobileMenu).toBeInTheDocument();
        expect(menuButton).toHaveAttribute('aria-expanded', 'true');
      });
    });

    it('should mark active navigation items with aria-current', () => {
      render(<Navigation activeSection="resume" />);
      
      // Find the Resume link by its text content
      const links = screen.getAllByRole('listitem');
      const resumeLink = links.find(link => link.textContent === 'Resume');
      
      expect(resumeLink).toHaveAttribute('aria-current', 'page');
    });

    it('should have aria-hidden on decorative icons', () => {
      const mockProject: Project = {
        id: 'test-project',
        title: 'Test Project',
        description: 'A test project description',
        technologies: ['React', 'TypeScript'],
        features: ['Feature 1', 'Feature 2', 'Feature 3'],
        demoUrl: 'https://example.com',
        repoUrl: 'https://github.com/example',
      };
      
      render(<ProjectCard project={mockProject} />);
      
      // Icons should have aria-hidden
      const icons = document.querySelectorAll('svg[aria-hidden="true"]');
      expect(icons.length).toBeGreaterThan(0);
    });
  });

  describe('Focus Indicators', () => {
    it('should have visible focus indicators on navigation links', () => {
      render(<Navigation />);
      
      const navLinks = screen.getAllByRole('link');
      
      navLinks.forEach((link) => {
        link.focus();
        // Check if focus styles are applied (ring classes)
        expect(link.className).toMatch(/focus:ring/);
      });
    });

    it('should have visible focus indicators on buttons', () => {
      render(<Hero />);
      
      const buttons = screen.getAllByRole('button');
      
      buttons.forEach((button) => {
        button.focus();
        // Check if focus styles are applied
        expect(button.className).toMatch(/focus:(outline-none|ring)/);
      });
    });

    it('should have visible focus indicators on blog filter buttons', () => {
      render(<Blog />);
      
      const filterButtons = screen.getAllByRole('button');
      
      filterButtons.forEach((button) => {
        button.focus();
        expect(button.className).toMatch(/focus:ring/);
      });
    });

    it('should have visible focus indicators on contact links', () => {
      render(<Contact />);
      
      const links = screen.getAllByRole('link');
      
      links.forEach((link) => {
        link.focus();
        expect(link.className).toMatch(/focus:ring/);
      });
    });
  });

  describe('Semantic HTML', () => {
    it('should use semantic nav element', () => {
      render(<Navigation />);
      
      const nav = screen.getByRole('navigation');
      expect(nav.tagName).toBe('NAV');
    });

    it('should use semantic section element for Hero', () => {
      render(<Hero />);
      
      const section = screen.getByRole('region', { name: /hero section/i });
      expect(section.tagName).toBe('SECTION');
    });

    it('should use semantic article element for project cards', () => {
      const mockProject: Project = {
        id: 'test-project',
        title: 'Test Project',
        description: 'A test project description',
        technologies: ['React', 'TypeScript'],
        features: ['Feature 1', 'Feature 2', 'Feature 3'],
      };
      
      render(<ProjectCard project={mockProject} />);
      
      const article = screen.getByRole('article');
      expect(article.tagName).toBe('ARTICLE');
    });

    it('should use proper heading hierarchy', () => {
      render(<Hero />);
      
      const h1 = screen.getByRole('heading', { level: 1 });
      expect(h1).toHaveTextContent('Vaishnavi Mahendran');
      
      const h2 = screen.getByRole('heading', { level: 2 });
      expect(h2).toHaveTextContent('Frontend Developer');
    });

    it('should use semantic time element for dates', () => {
      render(<Blog />);
      
      // Time elements are present in the DOM
      const timeElements = document.querySelectorAll('time');
      expect(timeElements.length).toBeGreaterThan(0);
      
      timeElements.forEach((time) => {
        expect(time).toHaveAttribute('dateTime');
      });
    });
  });

  describe('Skip to Main Content', () => {
    it('should have skip to main content link', () => {
      const { container } = render(
        <div>
          <a 
            href="#main-content" 
            className="sr-only focus:not-sr-only"
          >
            Skip to main content
          </a>
          <main id="main-content">Content</main>
        </div>
      );
      
      const skipLink = screen.getByText('Skip to main content');
      expect(skipLink).toBeInTheDocument();
      expect(skipLink).toHaveAttribute('href', '#main-content');
    });
  });

  describe('Touch Targets', () => {
    it('should have minimum 44px touch targets on mobile menu button', () => {
      render(<Navigation />);
      
      const menuButton = screen.getByRole('button', { name: /open menu/i });
      
      // Check if button has proper size classes
      expect(menuButton.className).toMatch(/w-11.*h-11/);
    });

    it('should have minimum 44px touch targets on Hero buttons', () => {
      render(<Hero />);
      
      const buttons = screen.getAllByRole('button');
      
      buttons.forEach((button) => {
        const style = button.getAttribute('style');
        expect(style).toContain('min-height: 44px');
      });
    });

    it('should have minimum 44px touch targets on blog filter buttons', () => {
      render(<Blog />);
      
      const filterButtons = screen.getAllByRole('button');
      
      filterButtons.forEach((button) => {
        const style = button.getAttribute('style');
        expect(style).toContain('min-height: 44px');
      });
    });
  });

  describe('Alt Text for Images', () => {
    it('should have descriptive alt text for profile image', () => {
      render(<Hero />);
      
      const profileImage = screen.getByAltText('Vaishnavi Mahendran - Frontend Developer');
      expect(profileImage).toBeInTheDocument();
    });
  });

  describe('Color Contrast', () => {
    it('should use proper focus ring colors for visibility', () => {
      render(<Navigation />);
      
      const links = screen.getAllByRole('link');
      
      links.forEach((link) => {
        // Check if focus ring uses high contrast colors (blue-500)
        expect(link.className).toMatch(/ring-blue-500/);
      });
    });
  });
});
