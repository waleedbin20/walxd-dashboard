import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import { DashboardHeader } from './DashboardHeader'

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})

describe('DashboardHeader', () => {
  beforeEach(() => {
    // Reset document classList before each test
    document.documentElement.classList.remove('dark')
  })

  it('renders the Walxd Dashboard title', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      expect(screen.getByText('Walxd Dashboard')).toBeInTheDocument()
    })
  })

  it('renders the logo with "W" letter', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      const logo = screen.getByText('W')
      expect(logo).toBeInTheDocument()
    })
  })

  it('displays the current time after mounting', async () => {
    render(<DashboardHeader />)
    
    // Wait for the time to be displayed (should match HH:MM:SS format)
    await waitFor(() => {
      const timeRegex = /\d{1,2}:\d{2}:\d{2}\s*(AM|PM)/i
      const timeElement = screen.getByText(timeRegex)
      expect(timeElement).toBeInTheDocument()
    })
  })

  it('displays the current date after mounting', async () => {
    render(<DashboardHeader />)
    
    // Wait for the date to be displayed (should contain year)
    await waitFor(() => {
      const currentYear = new Date().getFullYear().toString()
      expect(screen.getByText(new RegExp(currentYear))).toBeInTheDocument()
    })
  })

  it('renders theme toggle button', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      const themeButton = screen.getByLabelText(/Switch to (light|dark) mode/i)
      expect(themeButton).toBeInTheDocument()
    })
  })

  it('toggles dark mode when theme button is clicked', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      const themeButton = screen.getByLabelText(/Switch to (light|dark) mode/i)
      expect(themeButton).toBeInTheDocument()
    })

    const themeButton = screen.getByLabelText(/Switch to (light|dark) mode/i)
    
    // Click to toggle dark mode
    fireEvent.click(themeButton)
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    // Click again to toggle back
    fireEvent.click(themeButton)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('renders user avatar placeholder', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      const avatar = screen.getByText('U')
      expect(avatar).toBeInTheDocument()
    })
  })

  it('renders user menu button', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      const userMenuButton = screen.getByLabelText('User menu')
      expect(userMenuButton).toBeInTheDocument()
    })
  })

  it('opens user menu when clicked', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      const userMenuButton = screen.getByLabelText('User menu')
      expect(userMenuButton).toBeInTheDocument()
    })

    const userMenuButton = screen.getByLabelText('User menu')
    fireEvent.click(userMenuButton)

    // Check that the user menu dropdown is displayed
    expect(screen.getByText('Profile')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
    expect(screen.getByText('Sign out')).toBeInTheDocument()
    expect(screen.getByText('user@walxd.com')).toBeInTheDocument()
  })

  it('renders mobile hamburger menu button', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      const mobileMenuButton = screen.getByLabelText('Toggle mobile menu')
      expect(mobileMenuButton).toBeInTheDocument()
    })
  })

  it('toggles mobile menu when hamburger button is clicked', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      const mobileMenuButton = screen.getByLabelText('Toggle mobile menu')
      expect(mobileMenuButton).toBeInTheDocument()
    })

    const mobileMenuButton = screen.getByLabelText('Toggle mobile menu')
    
    // Mobile menu should be closed initially (light mode text not visible in mobile view by default on desktop)
    // Open the mobile menu
    fireEvent.click(mobileMenuButton)
    
    // The close icon should be visible (check aria-expanded)
    expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'true')
    
    // Close the mobile menu
    fireEvent.click(mobileMenuButton)
    expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('has proper accessibility attributes on theme toggle', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      const themeButton = screen.getByLabelText(/Switch to (light|dark) mode/i)
      expect(themeButton).toHaveAttribute('title')
    })
  })

  it('renders short title on mobile view', async () => {
    render(<DashboardHeader />)
    
    await waitFor(() => {
      // "Walxd" is the mobile short title
      const shortTitle = screen.getByText('Walxd')
      expect(shortTitle).toBeInTheDocument()
    })
  })
})
