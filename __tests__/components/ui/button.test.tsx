import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button, buttonVariants } from '@/components/ui/button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click Me</Button>)
    expect(screen.getByRole('button', { name: 'Click Me' })).toBeInTheDocument()
  })

  it('calls onClick handler', async () => {
    const onClick = jest.fn()
    render(<Button onClick={onClick}>Click</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('is disabled when disabled prop is set', () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('applies custom className', () => {
    render(<Button className="my-class">Styled</Button>)
    expect(screen.getByRole('button').className).toContain('my-class')
  })

  it('renders with neon variant', () => {
    render(<Button variant="neon">Neon</Button>)
    const btn = screen.getByRole('button')
    expect(btn.className).toContain('btn-gradient')
  })

  it('renders with different sizes', () => {
    const { rerender } = render(<Button size="sm">Small</Button>)
    expect(screen.getByRole('button').className).toContain('h-9')

    rerender(<Button size="lg">Large</Button>)
    expect(screen.getByRole('button').className).toContain('h-11')
  })

  it('renders as a child component when asChild is true', () => {
    render(
      <Button asChild>
        <a href="/test">Link Button</a>
      </Button>
    )
    const link = screen.getByRole('link', { name: 'Link Button' })
    expect(link).toBeInTheDocument()
    expect(link.tagName).toBe('A')
  })

  it('has correct display name', () => {
    expect(Button.displayName).toBe('Button')
  })
})

describe('buttonVariants', () => {
  it('returns a string for default variant', () => {
    const classes = buttonVariants({ variant: 'default', size: 'default' })
    expect(typeof classes).toBe('string')
    expect(classes.length).toBeGreaterThan(0)
  })

  it('returns different classes for different variants', () => {
    const defaultClasses = buttonVariants({ variant: 'default' })
    const ghostClasses = buttonVariants({ variant: 'ghost' })
    expect(defaultClasses).not.toBe(ghostClasses)
  })

  it('returns different classes for different sizes', () => {
    const smClasses = buttonVariants({ size: 'sm' })
    const lgClasses = buttonVariants({ size: 'lg' })
    expect(smClasses).not.toBe(lgClasses)
  })
})
