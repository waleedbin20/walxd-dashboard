'use client'

import React from 'react'

export type AgentStatus = 'pending' | 'in-progress' | 'completed'

export interface AgentData {
  id: string
  name: string
  status: AgentStatus
  progress: number
  tasksCompleted: number
  tasksTotal: number
}

interface AgentObjectCardProps {
  agentData: AgentData
}

const statusConfig: Record<AgentStatus, { label: string; bgColor: string; textColor: string }> = {
  pending: {
    label: 'Pending',
    bgColor: 'bg-amber-500/30',
    textColor: 'text-amber-200',
  },
  'in-progress': {
    label: 'In Progress',
    bgColor: 'bg-blue-500/30',
    textColor: 'text-blue-200',
  },
  completed: {
    label: 'Completed',
    bgColor: 'bg-emerald-500/30',
    textColor: 'text-emerald-200',
  },
}

export function AgentObjectCard({ agentData }: AgentObjectCardProps) {
  const { name, status, progress, tasksCompleted, tasksTotal } = agentData
  const statusConfigItem = statusConfig[status]
  const progressWidth = Math.min(Math.max(progress, 0), 100)

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      {/* Header with name and status badge */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-white truncate pr-2">{name}</h3>
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap ${statusConfigItem.bgColor} ${statusConfigItem.textColor}`}
        >
          {statusConfigItem.label}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-white/70">Progress</span>
          <span className="text-sm font-medium text-white">{progressWidth}%</span>
        </div>
        <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressWidth}%` }}
            role="progressbar"
            aria-valuenow={progressWidth}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${name} progress`}
          />
        </div>
      </div>

      {/* Task counter */}
      <div className="flex items-center justify-between bg-white/5 rounded-xl p-3 border border-white/10">
        <div className="flex items-center gap-2">
          <span className="text-lg">⚡</span>
          <span className="text-sm text-white/80">Tasks</span>
        </div>
        <span className="text-sm font-semibold text-white">
          {tasksCompleted}/{tasksTotal}
        </span>
      </div>
    </div>
  )
}
