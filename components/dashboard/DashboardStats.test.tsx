import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { DashboardStats, DashboardStatsData } from './DashboardStats'

describe('DashboardStats', () => {
  const mockStats: DashboardStatsData = {
    totalAgents: 10,
    activeAgents: 7,
    completedTasks: 45,
    overallProgress: 75,
  }

  it('renders total agents stat card', () => {
    render(<DashboardStats stats={mockStats} />)
    expect(screen.getByText('10')).toBeInTheDocument()
    expect(screen.getByText('Total Agents')).toBeInTheDocument()
  })

  it('renders active agents stat card', () => {
    render(<DashboardStats stats={mockStats} />)
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(screen.getByText('Active Agents')).toBeInTheDocument()
  })

  it('renders completed tasks stat card', () => {
    render(<DashboardStats stats={mockStats} />)
    expect(screen.getByText('45')).toBeInTheDocument()
    expect(screen.getByText('Completed Tasks')).toBeInTheDocument()
  })

  it('renders overall progress stat card with percentage suffix', () => {
    render(<DashboardStats stats={mockStats} />)
    expect(screen.getByText('75%')).toBeInTheDocument()
    expect(screen.getByText('Overall Progress')).toBeInTheDocument()
  })

  it('has accessible region with label', () => {
    render(<DashboardStats stats={mockStats} />)
    const region = screen.getByRole('region', { name: /dashboard statistics/i })
    expect(region).toBeInTheDocument()
  })

  it('formats large numbers with locale string', () => {
    const largeStats: DashboardStatsData = {
      totalAgents: 1000,
      activeAgents: 750,
      completedTasks: 5000,
      overallProgress: 85,
    }
    render(<DashboardStats stats={largeStats} />)
    expect(screen.getByText('1,000')).toBeInTheDocument()
    expect(screen.getByText('5,000')).toBeInTheDocument()
  })

  it('handles zero values correctly', () => {
    const zeroStats: DashboardStatsData = {
      totalAgents: 0,
      activeAgents: 0,
      completedTasks: 0,
      overallProgress: 0,
    }
    render(<DashboardStats stats={zeroStats} />)
    expect(screen.getAllByText('0')).toHaveLength(3)
    expect(screen.getByText('0%')).toBeInTheDocument()
  })

  it('renders all four stat cards', () => {
    const { container } = render(<DashboardStats stats={mockStats} />)
    const cards = container.querySelectorAll('.bg-white\\/10')
    expect(cards).toHaveLength(4)
  })
})
