import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from '@/components/navigation/navbar'

jest.mock('framer-motion', () => ({
  motion: {
    nav: React.forwardRef(({ children, ...props }: any, ref: any) => <nav ref={ref} {...filterMotionProps(props)}>{children}</nav>),
    div: React.forwardRef(({ children, ...props }: any, ref: any) => <div ref={ref} {...filterMotionProps(props)}>{children}</div>),
    button: React.forwardRef(({ children, ...props }: any, ref: any) => <button ref={ref} {...filterMotionProps(props)}>{children}</button>),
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
  Menu: (props: any) => <svg data-testid="menu-icon" {...props} />,
  X: (props: any) => <svg data-testid="x-icon" {...props} />,
  Code: (props: any) => <svg data-testid="code-icon" {...props} />,
}))

describe('Navbar', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn()
  })

  it('renders navigation items', () => {
    render(<Navbar />)
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Skills')).toBeInTheDocument()
    expect(screen.getByText('Projects')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('renders the Hire Me button', () => {
    render(<Navbar />)
    expect(screen.getByText('Hire Me')).toBeInTheDocument()
  })

  it('renders logo image', () => {
    render(<Navbar />)
    const img = screen.getByAltText('Georg Links')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', '/george1.space.logo.jpg')
  })

  it('shows mobile menu button', () => {
    render(<Navbar />)
    expect(screen.getByTestId('menu-icon')).toBeInTheDocument()
  })

  it('toggles mobile menu on button click', async () => {
    render(<Navbar />)
    const mobileToggleButtons = screen.getAllByRole('button').filter(
      (btn) => btn.className.includes('md:hidden')
    )
    expect(mobileToggleButtons.length).toBeGreaterThan(0)

    await userEvent.click(mobileToggleButtons[0])
    expect(screen.getByTestId('x-icon')).toBeInTheDocument()
  })
})
