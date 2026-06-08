# Testing Guide

## Overview

This project uses Jest and React Testing Library for testing React components and functionality.

## Testing Stack

- **Jest**: JavaScript testing framework
- **React Testing Library**: Testing utilities for React components
- **jest-dom**: Custom Jest matchers for DOM assertions
- **jest-environment-jsdom**: DOM environment for Jest

## Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (for development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Test File Structure

Tests should be placed in one of these locations:
- `__tests__/` directory with `.test.tsx` or `.spec.tsx` extension
- Next to the component file with `.test.tsx` or `.spec.tsx` extension

Example:
```
components/
  Navigation.tsx
  Navigation.test.tsx
```

## Writing Tests

### Basic Component Test

```typescript
import { render, screen } from '@testing-library/react'
import MyComponent from './MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Expected Text')).toBeInTheDocument()
  })
})
```

### Testing User Interactions

```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import Button from './Button'

describe('Button', () => {
  it('should call onClick when clicked', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click Me</Button>)
    
    fireEvent.click(screen.getByText('Click Me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
```

### Testing Async Behavior

```typescript
import { render, screen, waitFor } from '@testing-library/react'
import AsyncComponent from './AsyncComponent'

describe('AsyncComponent', () => {
  it('should display data after loading', async () => {
    render(<AsyncComponent />)
    
    await waitFor(() => {
      expect(screen.getByText('Loaded Data')).toBeInTheDocument()
    })
  })
})
```

## Mocks Available

The test setup includes the following global mocks:

### IntersectionObserver
Used for scroll animations and lazy loading:
```typescript
// Already mocked globally, no additional setup needed
```

### window.matchMedia
Used for responsive design tests:
```typescript
// Already mocked globally, no additional setup needed
```

### scrollIntoView
Used for smooth scroll navigation:
```typescript
// Already mocked globally, no additional setup needed
```

## Best Practices

1. **Test user behavior, not implementation details**
   - Focus on what users see and do
   - Avoid testing internal state or methods

2. **Use semantic queries**
   - Prefer `getByRole`, `getByLabelText`, `getByText`
   - Avoid `getByTestId` unless necessary

3. **Keep tests simple and focused**
   - One assertion per test when possible
   - Clear test descriptions

4. **Mock external dependencies**
   - API calls
   - Third-party libraries
   - Browser APIs

5. **Test accessibility**
   - Ensure proper ARIA labels
   - Test keyboard navigation
   - Verify focus management

## Coverage Goals

- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

View coverage report after running `npm run test:coverage` in the `coverage/` directory.
