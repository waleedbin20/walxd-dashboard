import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { AgentObjectsList } from './AgentObjectsList'
import { AgentData } from './AgentObjectCard'

describe('AgentObjectsList', () => {
  const mockAgents: AgentData[] = [
    {
      id: 'agent-1',
      name: 'Data Sync Agent',
      status: 'in-progress',
      progress: 65,
      tasksCompleted: 3,
      tasksTotal: 5,
    },
    {
      id: 'agent-2',
      name: 'Analytics Agent',
      status: 'completed',
      progress: 100,
      tasksCompleted: 8,
      tasksTotal: 8,
    },
    {
      id: 'agent-3',
      name: 'Report Generator',
      status: 'pending',
      progress: 0,
      tasksCompleted: 0,
      tasksTotal: 4,
    },
  ]

  it('renders header with title', () => {
    render(<AgentObjectsList agents={mockAgents} />)
    expect(screen.getByText('Agents')).toBeInTheDocument()
  })

  it('renders correct agent count in header', () => {
    render(<AgentObjectsList agents={mockAgents} />)
    expect(screen.getByText('3 Agents')).toBeInTheDocument()
  })

  it('renders singular "Agent" when there is only one agent', () => {
    render(<AgentObjectsList agents={[mockAgents[0]]} />)
    expect(screen.getByText('1 Agent')).toBeInTheDocument()
  })

  it('renders all agent cards', () => {
    render(<AgentObjectsList agents={mockAgents} />)
    expect(screen.getByText('Data Sync Agent')).toBeInTheDocument()
    expect(screen.getByText('Analytics Agent')).toBeInTheDocument()
    expect(screen.getByText('Report Generator')).toBeInTheDocument()
  })

  it('shows empty state when no agents provided', () => {
    render(<AgentObjectsList agents={[]} />)
    expect(screen.getByText('No Agents Found')).toBeInTheDocument()
    expect(screen.getByText('There are no agents to display. Create a new agent to get started.')).toBeInTheDocument()
  })

  it('shows "0 Agents" count when no agents', () => {
    render(<AgentObjectsList agents={[]} />)
    expect(screen.getByText('0 Agents')).toBeInTheDocument()
  })

  it('renders with empty array', () => {
    render(<AgentObjectsList agents={[]} />)
    expect(screen.getByText('Agents')).toBeInTheDocument()
  })

  it('renders correct number of agent cards', () => {
    render(<AgentObjectsList agents={mockAgents} />)
    // Each agent card has a progress bar with role="progressbar"
    const progressBars = screen.getAllByRole('progressbar')
    expect(progressBars).toHaveLength(3)
  })
})
