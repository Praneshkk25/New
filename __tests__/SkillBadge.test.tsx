import { render, screen } from '@testing-library/react';
import SkillBadge from '@/components/SkillBadge';

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  },
}));

describe('SkillBadge Component', () => {
  it('renders skill text', () => {
    render(<SkillBadge skill="React" />);
    expect(screen.getByText('React')).toBeInTheDocument();
  });

  it('renders with primary variant by default', () => {
    const { container } = render(<SkillBadge skill="TypeScript" />);
    const badge = container.querySelector('span');
    expect(badge).toHaveClass('from-blue-500');
    expect(badge).toHaveClass('to-purple-500');
  });

  it('renders with secondary variant', () => {
    const { container } = render(<SkillBadge skill="JavaScript" variant="secondary" />);
    const badge = container.querySelector('span');
    expect(badge).toHaveClass('from-purple-500');
    expect(badge).toHaveClass('to-pink-500');
  });

  it('renders with accent variant', () => {
    const { container } = render(<SkillBadge skill="Next.js" variant="accent" />);
    const badge = container.querySelector('span');
    expect(badge).toHaveClass('from-teal-500');
    expect(badge).toHaveClass('to-blue-500');
  });

  it('applies correct styling classes', () => {
    const { container } = render(<SkillBadge skill="Node.js" />);
    const badge = container.querySelector('span');
    expect(badge).toHaveClass('inline-block');
    expect(badge).toHaveClass('px-4');
    expect(badge).toHaveClass('py-2');
    expect(badge).toHaveClass('rounded-full');
    expect(badge).toHaveClass('text-sm');
    expect(badge).toHaveClass('font-medium');
    expect(badge).toHaveClass('text-white');
    expect(badge).toHaveClass('shadow-md');
  });
});
