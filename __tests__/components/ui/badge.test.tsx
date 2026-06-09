import React from 'react'
import { render, screen } from '@testing-library/react'
import { Badge, badgeVariants } from '@/components/ui/badge'

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>Test Badge</Badge>)
    expect(screen.getByText('Test Badge')).toBeInTheDocument()
  })

  it('applies default variant classes', () => {
    render(<Badge>Default</Badge>)
    const badge = screen.getByText('Default')
    expect(badge.className).toContain('inline-flex')
    expect(badge.className).toContain('rounded-full')
  })

  it('accepts custom className', () => {
    render(<Badge className="my-custom-class">Custom</Badge>)
    const badge = screen.getByText('Custom')
    expect(badge.className).toContain('my-custom-class')
  })

  it('renders with secondary variant', () => {
    render(<Badge variant="secondary">Secondary</Badge>)
    expect(screen.getByText('Secondary')).toBeInTheDocument()
  })

  it('renders with destructive variant', () => {
    render(<Badge variant="destructive">Destructive</Badge>)
    expect(screen.getByText('Destructive')).toBeInTheDocument()
  })

  it('renders with outline variant', () => {
    render(<Badge variant="outline">Outline</Badge>)
    expect(screen.getByText('Outline')).toBeInTheDocument()
  })

  it('passes additional HTML attributes', () => {
    render(<Badge data-testid="my-badge">Attrs</Badge>)
    expect(screen.getByTestId('my-badge')).toBeInTheDocument()
  })
})

describe('badgeVariants', () => {
  it('returns a string for default variant', () => {
    const classes = badgeVariants({ variant: 'default' })
    expect(typeof classes).toBe('string')
    expect(classes.length).toBeGreaterThan(0)
  })

  it('returns different classes for different variants', () => {
    const defaultClasses = badgeVariants({ variant: 'default' })
    const outlineClasses = badgeVariants({ variant: 'outline' })
    expect(defaultClasses).not.toBe(outlineClasses)
  })
})
