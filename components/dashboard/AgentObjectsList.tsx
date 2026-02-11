'use client'

import React from 'react'
import { AgentObjectCard, AgentData } from './AgentObjectCard'

interface AgentObjectsListProps {
  agents: AgentData[]
}

export function AgentObjectsList({ agents }: AgentObjectsListProps) {
  const agentCount = agents.length

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 shadow-xl">
      {/* Header with count */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">Agents</h2>
        <span className="text-sm font-medium text-white/80 bg-white/10 px-3 py-1 rounded-full">
          {agentCount} {agentCount === 1 ? 'Agent' : 'Agents'}
        </span>
      </div>

      {/* Agents grid */}
      {agentCount > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentObjectCard key={agent.id} agentData={agent} />
          ))}
        </div>
      ) : (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="text-4xl mb-4">🤖</div>
          <h3 className="text-lg font-medium text-white/90 mb-2">No Agents Found</h3>
          <p className="text-sm text-white/60 max-w-xs">
            There are no agents to display. Create a new agent to get started.
          </p>
        </div>
      )}
    </div>
  )
}
