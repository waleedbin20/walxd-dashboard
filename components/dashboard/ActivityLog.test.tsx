import React from 'react'
import { render, screen } from '@testing-library/react'
import { ActivityLog, Activity, ActivityType } from './ActivityLog'

describe('ActivityLog', () => {
  const mockActivities: Activity[] = [
    {
      id: '1',
      agentName: 'Data Sync Agent',
      type: 'created' as ActivityType,
      description: 'Created new data pipeline',
      timestamp: '2 mins ago',
    },
    {
      id: '2',
      agentName: 'Analytics Agent',
      type: 'updated' as ActivityType,
      description: 'Updated report configuration',
      timestamp: '15 mins ago',
    },
    {
      id: '3',
      agentName: 'Report Generator',
      type: 'completed' as ActivityType,
      description: 'Completed monthly report',
      timestamp: '1 hour ago',
    },
  ]

  it('renders with default title', () => {
    render(<ActivityLog activities={mockActivities} />)
    expect(screen.getByText('Recent Activity')).toBeInTheDocument()
  })

  it('renders with custom title', () => {
    render(<ActivityLog activities={mockActivities} title="Agent Activity" />)
    expect(screen.getByText('Agent Activity')).toBeInTheDocument()
  })

  it('displays the correct number of activities', () => {
    render(<ActivityLog activities={mockActivities} />)
    expect(screen.getByText('3 activities')).toBeInTheDocument()
  })

  it('displays single activity count correctly', () => {
    render(<ActivityLog activities={[mockActivities[0]]} />)
    expect(screen.getByText('1 activity')).toBeInTheDocument()
  })

  it('renders all activity agent names', () => {
    render(<ActivityLog activities={mockActivities} />)
    expect(screen.getByText('Data Sync Agent')).toBeInTheDocument()
    expect(screen.getByText('Analytics Agent')).toBeInTheDocument()
    expect(screen.getByText('Report Generator')).toBeInTheDocument()
  })

  it('renders all activity descriptions', () => {
    render(<ActivityLog activities={mockActivities} />)
    expect(screen.getByText('Created new data pipeline')).toBeInTheDocument()
    expect(screen.getByText('Updated report configuration')).toBeInTheDocument()
    expect(screen.getByText('Completed monthly report')).toBeInTheDocument()
  })

  it('renders all activity timestamps', () => {
    render(<ActivityLog activities={mockActivities} />)
    expect(screen.getByText('2 mins ago')).toBeInTheDocument()
    expect(screen.getByText('15 mins ago')).toBeInTheDocument()
    expect(screen.getByText('1 hour ago')).toBeInTheDocument()
  })

  it('renders correct type labels', () => {
    render(<ActivityLog activities={mockActivities} />)
    expect(screen.getByText('Created')).toBeInTheDocument()
    expect(screen.getByText('Updated')).toBeInTheDocument()
    expect(screen.getByText('Completed')).toBeInTheDocument()
  })

  it('renders empty state when no activities provided', () => {
    render(<ActivityLog activities={[]} />)
    expect(screen.getByText('No recent activity')).toBeInTheDocument()
    expect(screen.getByText('Activities will appear here when agents perform actions')).toBeInTheDocument()
  })

  it('renders empty state when activities prop is undefined', () => {
    render(<ActivityLog />)
    expect(screen.getByText('No recent activity')).toBeInTheDocument()
  })

  it('applies correct color coding for created type', () => {
    const { container } = render(<ActivityLog activities={[mockActivities[0]]} />)
    const badge = container.querySelector('.bg-blue-500\\/30')
    expect(badge).toBeInTheDocument()
  })

  it('applies correct color coding for updated type', () => {
    const { container } = render(<ActivityLog activities={[mockActivities[1]]} />)
    const badge = container.querySelector('.bg-amber-500\\/30')
    expect(badge).toBeInTheDocument()
  })

  it('applies correct color coding for completed type', () => {
    const { container } = render(<ActivityLog activities={[mockActivities[2]]} />)
    const badge = container.querySelector('.bg-emerald-500\\/30')
    expect(badge).toBeInTheDocument()
  })

  it('renders icons for each activity type', () => {
    const { container } = render(<ActivityLog activities={mockActivities} />)
    // Check that the icons are rendered (✨ for created, 📝 for updated, ✅ for completed)
    expect(container.textContent).toContain('✨')
    expect(container.textContent).toContain('📝')
    expect(container.textContent).toContain('✅')
  })

  it('renders empty state icon', () => {
    render(<ActivityLog activities={[]} />)
    expect(screen.getByText('📋')).toBeInTheDocument()
  })
})
