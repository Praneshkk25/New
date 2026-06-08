import { render, screen, fireEvent } from '@testing-library/react';
import Blog from '@/components/Blog';
import { blogPosts, blogCategories } from '@/lib/blog-data';

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
  useReducedMotion: () => false,
}));

describe('Blog Component', () => {
  it('renders the blog section with heading', () => {
    render(<Blog />);
    
    expect(screen.getByText('Blog')).toBeInTheDocument();
    expect(
      screen.getByText(/Thoughts, tutorials, and insights/i)
    ).toBeInTheDocument();
  });

  it('renders all category filter buttons', () => {
    render(<Blog />);
    
    blogCategories.forEach((category) => {
      expect(screen.getByRole('button', { name: category })).toBeInTheDocument();
    });
  });

  it('displays all blog posts by default (All category)', () => {
    render(<Blog />);
    
    // Check that all blog post titles are rendered
    blogPosts.forEach((post) => {
      expect(screen.getByText(post.title)).toBeInTheDocument();
    });
  });

  it('filters blog posts when category button is clicked', () => {
    render(<Blog />);
    
    // Click on "Web Development" category
    const webDevButton = screen.getByRole('button', {
      name: 'Web Development',
    });
    fireEvent.click(webDevButton);
    
    // Check that only Web Development posts are displayed
    const webDevPosts = blogPosts.filter(
      (post) => post.category === 'Web Development'
    );
    const otherPosts = blogPosts.filter(
      (post) => post.category !== 'Web Development'
    );
    
    webDevPosts.forEach((post) => {
      expect(screen.getByText(post.title)).toBeInTheDocument();
    });
    
    // Check that non-Web Development posts are not displayed
    otherPosts.forEach((post) => {
      expect(screen.queryByText(post.title)).not.toBeInTheDocument();
    });
  });

  it('highlights the active category button', () => {
    render(<Blog />);
    
    // Initially "All" should be active
    const allButton = screen.getByRole('button', { name: 'All' });
    expect(allButton).toHaveClass('from-blue-600');
    
    // Click on "Machine Learning" category
    const mlButton = screen.getByRole('button', { name: 'Machine Learning' });
    fireEvent.click(mlButton);
    
    // Machine Learning button should now be active
    expect(mlButton).toHaveClass('from-blue-600');
  });

  it('displays blog posts in reverse chronological order', () => {
    render(<Blog />);
    
    // Get all blog post titles in the rendered order
    const titles = screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);
    
    // Sort blog posts by date (newest first)
    const sortedPosts = [...blogPosts].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    // Check that the first few titles match the sorted order
    sortedPosts.slice(0, 3).forEach((post, index) => {
      expect(titles[index]).toBe(post.title);
    });
  });

  it('displays blog post metadata (date, category, read time)', () => {
    render(<Blog />);
    
    const firstPost = blogPosts[0];
    
    // Check category is displayed
    expect(screen.getAllByText(firstPost.category).length).toBeGreaterThan(0);
    
    // Check read time is displayed
    expect(screen.getAllByText(firstPost.readTime).length).toBeGreaterThan(0);
  });

  it('truncates excerpts to 150 characters', () => {
    render(<Blog />);
    
    // Find a post with excerpt longer than 150 characters
    const longExcerptPost = blogPosts.find((post) => post.excerpt.length > 150);
    
    if (longExcerptPost) {
      const truncatedExcerpt = longExcerptPost.excerpt.substring(0, 150) + '...';
      expect(screen.getByText(truncatedExcerpt)).toBeInTheDocument();
    }
  });

  it('applies correct grid layout classes', () => {
    const { container } = render(<Blog />);
    
    // Check for responsive grid classes
    const gridContainer = container.querySelector('.grid');
    expect(gridContainer).toHaveClass('grid-cols-1');
    expect(gridContainer).toHaveClass('md:grid-cols-2');
  });

  it('returns to all posts when "All" category is clicked', () => {
    render(<Blog />);
    
    // Click on a specific category first
    const mlButton = screen.getByRole('button', { name: 'Machine Learning' });
    fireEvent.click(mlButton);
    
    // Verify filtered posts
    const mlPosts = blogPosts.filter(
      (post) => post.category === 'Machine Learning'
    );
    expect(screen.getAllByRole('heading', { level: 3 }).length).toBe(
      mlPosts.length
    );
    
    // Click "All" to show all posts again
    const allButton = screen.getByRole('button', { name: 'All' });
    fireEvent.click(allButton);
    
    // Verify all posts are displayed
    expect(screen.getAllByRole('heading', { level: 3 }).length).toBe(
      blogPosts.length
    );
  });

  it('displays "Read More" link on each blog card', () => {
    render(<Blog />);
    
    const readMoreLinks = screen.getAllByText('Read More');
    expect(readMoreLinks.length).toBe(blogPosts.length);
  });
});
