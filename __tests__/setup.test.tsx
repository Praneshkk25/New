/**
 * Basic test to verify Jest and Testing Library setup
 */
import { render, screen } from '@testing-library/react'

describe('Testing Infrastructure', () => {
  it('should render a basic component', () => {
    const TestComponent = () => <div>Test Setup Complete</div>
    render(<TestComponent />)
    expect(screen.getByText('Test Setup Complete')).toBeInTheDocument()
  })

  it('should have IntersectionObserver mock available', () => {
    expect(global.IntersectionObserver).toBeDefined()
    const observer = new IntersectionObserver(() => {})
    expect(observer).toBeDefined()
  })

  it('should have matchMedia mock available', () => {
    expect(window.matchMedia).toBeDefined()
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    expect(mediaQuery).toBeDefined()
  })
})
