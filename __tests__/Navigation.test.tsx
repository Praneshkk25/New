import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Navigation from '@/components/Navigation';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, layoutId, initial, animate, exit, transition, viewport, whileInView, ...props }: any) => (
      <div data-testid={layoutId} {...props}>{children}</div>
    ),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock Intersection Observer
const mockIntersectionObserver = jest.fn();
mockIntersectionObserver.mockReturnValue({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
});
window.IntersectionObserver = mockIntersectionObserver as any;

// Mock scrollIntoView and scrollTo
Element.prototype.scrollIntoView = jest.fn();
window.scrollTo = jest.fn();

describe('Navigation Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Navigation link rendering', () => {
    it('should render all navigation links', () => {
      render(<Navigation />);

      expect(screen.getByText('Resume')).toBeInTheDocument();
      expect(screen.getByText('Projects')).toBeInTheDocument();
      expect(screen.getByText('Blog')).toBeInTheDocument();
      expect(screen.getByText('Contact')).toBeInTheDocument();
    });

    it('should render the logo/name', () => {
      render(<Navigation />);

      expect(screen.getByText('Vaishnavi Mahendran')).toBeInTheDocument();
    });

    it('should render navigation links with correct href attributes', () => {
      render(<Navigation />);

      const resumeLink = screen.getAllByText('Resume')[0].closest('a');
      const projectsLink = screen.getAllByText('Projects')[0].closest('a');
      const blogLink = screen.getAllByText('Blog')[0].closest('a');
      const contactLink = screen.getAllByText('Contact')[0].closest('a');

      expect(resumeLink).toHaveAttribute('href', '#resume');
      expect(projectsLink).toHaveAttribute('href', '#projects');
      expect(blogLink).toHaveAttribute('href', '#blog');
      expect(contactLink).toHaveAttribute('href', '#contact');
    });

    it('should highlight active section when activeSection prop is provided', () => {
      render(<Navigation activeSection="projects" />);

      const projectsLinks = screen.getAllByText('Projects');
      const desktopProjectsLink = projectsLinks[0];

      expect(desktopProjectsLink).toHaveClass('text-blue-600');
    });
  });

  describe('Mobile menu toggle functionality', () => {
    it('should render mobile menu button', () => {
      render(<Navigation />);

      const menuButton = screen.getByLabelText('Open menu');
      expect(menuButton).toBeInTheDocument();
    });

    it('should toggle mobile menu when button is clicked', () => {
      render(<Navigation />);

      const menuButton = screen.getByLabelText('Open menu');
      fireEvent.click(menuButton);

      // After opening, button should show "Close menu"
      expect(screen.getByLabelText('Close menu')).toBeInTheDocument();
    });

    it('should close mobile menu when a navigation link is clicked', () => {
      render(<Navigation />);

      // Open menu
      const menuButton = screen.getByLabelText('Open menu');
      fireEvent.click(menuButton);

      // Click a navigation link in mobile menu
      const mobileLinks = screen.getAllByText('Resume');
      const mobileResumeLink = mobileLinks[mobileLinks.length - 1];
      fireEvent.click(mobileResumeLink);

      // Menu should close
      expect(screen.getByLabelText('Open menu')).toBeInTheDocument();
    });

    it('should have correct aria-expanded attribute', () => {
      render(<Navigation />);

      const menuButton = screen.getByLabelText('Open menu');
      expect(menuButton).toHaveAttribute('aria-expanded', 'false');

      fireEvent.click(menuButton);
      const closeButton = screen.getByLabelText('Close menu');
      expect(closeButton).toHaveAttribute('aria-expanded', 'true');
    });
  });

  describe('Smooth scroll behavior', () => {
    it('should call scrollIntoView when navigation link is clicked', () => {
      // Create mock sections
      const mockSection = document.createElement('section');
      mockSection.id = 'resume';
      document.body.appendChild(mockSection);

      render(<Navigation />);

      const resumeLinks = screen.getAllByText('Resume');
      const desktopResumeLink = resumeLinks[0];
      fireEvent.click(desktopResumeLink);

      expect(mockSection.scrollIntoView).toHaveBeenCalledWith({
        behavior: 'smooth',
        block: 'start',
      });

      document.body.removeChild(mockSection);
    });

    it('should scroll to top when logo is clicked', () => {
      const scrollToSpy = jest.spyOn(window, 'scrollTo');

      render(<Navigation />);

      const logo = screen.getByText('Vaishnavi Mahendran');
      fireEvent.click(logo);

      expect(scrollToSpy).toHaveBeenCalledWith({
        top: 0,
        behavior: 'smooth',
      });

      scrollToSpy.mockRestore();
    });

    it('should prevent default link behavior', () => {
      const mockSection = document.createElement('section');
      mockSection.id = 'projects';
      document.body.appendChild(mockSection);

      render(<Navigation />);

      const projectsLinks = screen.getAllByText('Projects');
      const desktopProjectsLink = projectsLinks[0];
      
      const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
      const preventDefaultSpy = jest.spyOn(clickEvent, 'preventDefault');
      
      desktopProjectsLink.dispatchEvent(clickEvent);

      expect(preventDefaultSpy).toHaveBeenCalled();

      document.body.removeChild(mockSection);
    });
  });

  describe('Intersection Observer setup', () => {
    it('should set up Intersection Observer on mount', () => {
      render(<Navigation />);

      expect(mockIntersectionObserver).toHaveBeenCalled();
    });

    it('should observe sections for active highlighting', () => {
      const observeMock = jest.fn();
      mockIntersectionObserver.mockReturnValue({
        observe: observeMock,
        unobserve: jest.fn(),
        disconnect: jest.fn(),
      });

      // Create mock sections
      const sections = ['resume', 'projects', 'blog', 'contact'];
      sections.forEach((id) => {
        const section = document.createElement('section');
        section.id = id;
        document.body.appendChild(section);
      });

      render(<Navigation />);

      expect(observeMock).toHaveBeenCalledTimes(4);

      // Cleanup
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) document.body.removeChild(section);
      });
    });

    it('should disconnect observer on unmount', () => {
      const disconnectMock = jest.fn();
      mockIntersectionObserver.mockReturnValue({
        observe: jest.fn(),
        unobserve: jest.fn(),
        disconnect: disconnectMock,
      });

      const { unmount } = render(<Navigation />);
      unmount();

      expect(disconnectMock).toHaveBeenCalled();
    });
  });
});
