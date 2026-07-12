import React from 'react'
import { render, screen } from '@testing-library/react'
import { Footer } from '@/components/navigation/footer'

jest.mock('framer-motion', () => ({
  motion: {
    div: React.forwardRef(({ children, ...props }: any, ref: any) => <div ref={ref} {...filterMotionProps(props)}>{children}</div>),
    button: React.forwardRef(({ children, ...props }: any, ref: any) => <button ref={ref} {...filterMotionProps(props)}>{children}</button>),
    a: React.forwardRef(({ children, ...props }: any, ref: any) => <a ref={ref} {...filterMotionProps(props)}>{children}</a>),
    p: React.forwardRef(({ children, ...props }: any, ref: any) => <p ref={ref} {...filterMotionProps(props)}>{children}</p>),
    footer: React.forwardRef(({ children, ...props }: any, ref: any) => <footer ref={ref} {...filterMotionProps(props)}>{children}</footer>),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

function filterMotionProps(props: Record<string, any>) {
  const filtered: Record<string, any> = {}
  for (const key of Object.keys(props)) {
    if (
      !['initial', 'animate', 'exit', 'transition', 'whileInView', 'viewport',
       'whileHover', 'whileTap', 'variants', 'layout'].includes(key)
    ) {
      filtered[key] = props[key]
    }
  }
  return filtered
}

jest.mock('lucide-react', () => ({
  Github: (props: any) => <svg data-testid="github-icon" {...props} />,
  Linkedin: (props: any) => <svg data-testid="linkedin-icon" {...props} />,
  Twitter: (props: any) => <svg data-testid="twitter-icon" {...props} />,
  Mail: (props: any) => <svg data-testid="mail-icon" {...props} />,
  Heart: (props: any) => <svg data-testid="heart-icon" {...props} />,
  ArrowUp: (props: any) => <svg data-testid="arrowup-icon" {...props} />,
  Code: (props: any) => <svg data-testid="code-icon" {...props} />,
  Zap: (props: any) => <svg data-testid="zap-icon" {...props} />,
}))

describe('Footer', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn()
  })

  it('renders the footer element', () => {
    const { container } = render(<Footer />)
    expect(container.querySelector('footer')).toBeInTheDocument()
  })

  it('renders the brand description', () => {
    render(<Footer />)
    expect(
      screen.getByText(/Full Stack Developer specializing in AI integration/i)
    ).toBeInTheDocument()
  })

  it('shows available for projects status', () => {
    render(<Footer />)
    expect(screen.getByText('Available for projects')).toBeInTheDocument()
  })

  it('renders the logo image', () => {
    render(<Footer />)
    const img = screen.getByAltText('Georg Links')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', '/george1.space.logo.jpg')
  })

  it('renders UI/UX tools section', () => {
    render(<Footer />)
    expect(screen.getByText('UI/UX')).toBeInTheDocument()
    expect(screen.getByText('Figma')).toBeInTheDocument()
    expect(screen.getByText('Blender')).toBeInTheDocument()
  })

  it('renders technologies section', () => {
    render(<Footer />)
    expect(screen.getByText('AI / ML')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('Stripe')).toBeInTheDocument()
  })

  it('renders copyright text', () => {
    render(<Footer />)
    expect(screen.getByText(/© 2024 Georg Links/)).toBeInTheDocument()
  })
})
