import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { AgentObjectCard, AgentData } from './AgentObjectCard'

describe('AgentObjectCard', () => {
  const mockAgent: AgentData = {
    id: 'agent-1',
    name: 'Data Sync Agent',
    status: 'in-progress',
    progress: 65,
    tasksCompleted: 3,
    tasksTotal: 5,
  }

  it('renders agent name', () => {
    render(<AgentObjectCard agentData={mockAgent} />)
    expect(screen.getByText('Data Sync Agent')).toBeInTheDocument()
  })

  it('renders correct status badge for in-progress', () => {
    render(<AgentObjectCard agentData={mockAgent} />)
    expect(screen.getByText('In Progress')).toBeInTheDocument()
  })

  it('renders correct status badge for pending', () => {
    const pendingAgent = { ...mockAgent, status: 'pending' as const }
    render(<AgentObjectCard agentData={pendingAgent} />)
    expect(screen.getByText('Pending')).toBeInTheDocument()
  })

  it('renders correct status badge for completed', () => {
    const completedAgent = { ...mockAgent, status: 'completed' as const }
    render(<AgentObjectCard agentData={completedAgent} />)
    expect(screen.getByText('Completed')).toBeInTheDocument()
  })

  it('displays progress percentage', () => {
    render(<AgentObjectCard agentData={mockAgent} />)
    expect(screen.getByText('65%')).toBeInTheDocument()
  })

  it('displays task counter correctly', () => {
    render(<AgentObjectCard agentData={mockAgent} />)
    expect(screen.getByText('3/5')).toBeInTheDocument()
  })

  it('has accessible progressbar', () => {
    render(<AgentObjectCard agentData={mockAgent} />)
    const progressBar = screen.getByRole('progressbar')
    expect(progressBar).toHaveAttribute('aria-valuenow', '65')
    expect(progressBar).toHaveAttribute('aria-valuemin', '0')
    expect(progressBar).toHaveAttribute('aria-valuemax', '100')
  })

  it('clamps progress to 100 when exceeding', () => {
    const agentWithHighProgress = { ...mockAgent, progress: 150 }
    render(<AgentObjectCard agentData={agentWithHighProgress} />)
    expect(screen.getByText('100%')).toBeInTheDocument()
  })

  it('clamps progress to 0 when negative', () => {
    const agentWithNegativeProgress = { ...mockAgent, progress: -10 }
    render(<AgentObjectCard agentData={agentWithNegativeProgress} />)
    expect(screen.getByText('0%')).toBeInTheDocument()
  })
})
