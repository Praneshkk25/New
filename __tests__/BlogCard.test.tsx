import { render, screen } from '@testing-library/react';
import BlogCard from '@/components/BlogCard';
import { BlogPost } from '@/types';

const mockPost: BlogPost = {
  slug: 'test-post',
  title: 'Test Blog Post',
  excerpt: 'This is a test excerpt for the blog post.',
  content: 'Full content here',
  date: '2024-01-15',
  category: 'Web Development',
  tags: ['React', 'Testing'],
  readTime: '5 min read',
};

const longExcerptPost: BlogPost = {
  ...mockPost,
  excerpt:
    'This is a very long excerpt that exceeds 150 characters and should be truncated with ellipsis at the end to maintain a consistent card height and improve readability across all blog cards.',
};

describe('BlogCard Component', () => {
  it('renders blog post title', () => {
    render(<BlogCard post={mockPost} />);
    
    expect(screen.getByText('Test Blog Post')).toBeInTheDocument();
  });

  it('renders blog post excerpt', () => {
    render(<BlogCard post={mockPost} />);
    
    expect(
      screen.getByText('This is a test excerpt for the blog post.')
    ).toBeInTheDocument();
  });

  it('truncates excerpt to 150 characters', () => {
    render(<BlogCard post={longExcerptPost} />);
    
    const truncatedText = longExcerptPost.excerpt.substring(0, 150) + '...';
    expect(screen.getByText(truncatedText)).toBeInTheDocument();
  });

  it('renders category badge', () => {
    render(<BlogCard post={mockPost} />);
    
    expect(screen.getByText('Web Development')).toBeInTheDocument();
  });

  it('renders formatted date', () => {
    render(<BlogCard post={mockPost} />);
    
    // Date should be formatted as "Jan 15, 2024"
    expect(screen.getByText('Jan 15, 2024')).toBeInTheDocument();
  });

  it('renders read time', () => {
    render(<BlogCard post={mockPost} />);
    
    expect(screen.getByText('5 min read')).toBeInTheDocument();
  });

  it('renders "Read More" link', () => {
    render(<BlogCard post={mockPost} />);
    
    expect(screen.getByText('Read More')).toBeInTheDocument();
  });

  it('wraps content in a link to the blog post', () => {
    const { container } = render(<BlogCard post={mockPost} />);
    
    const link = container.querySelector('a');
    expect(link).toHaveAttribute('href', '/blog/test-post');
  });

  it('applies hover effect classes', () => {
    const { container } = render(<BlogCard post={mockPost} />);
    
    const article = container.querySelector('article');
    expect(article).toHaveClass('group');
    expect(article).toHaveClass('hover:shadow-xl');
    expect(article).toHaveClass('hover:-translate-y-2');
  });

  it('displays calendar and clock icons', () => {
    const { container } = render(<BlogCard post={mockPost} />);
    
    // Check for SVG icons (lucide-react renders SVGs)
    const svgs = container.querySelectorAll('svg');
    expect(svgs.length).toBeGreaterThan(0);
  });

  it('renders with proper semantic HTML structure', () => {
    const { container } = render(<BlogCard post={mockPost} />);
    
    // Should have an article element
    const article = container.querySelector('article');
    expect(article).toBeInTheDocument();
    
    // Should have a time element with datetime attribute
    const time = container.querySelector('time');
    expect(time).toHaveAttribute('datetime', '2024-01-15');
  });
});
