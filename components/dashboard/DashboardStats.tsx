'use client'

import React from 'react'

export interface DashboardStatsData {
  totalAgents: number
  activeAgents: number
  completedTasks: number
  overallProgress: number
}

interface DashboardStatsProps {
  stats: DashboardStatsData
}

interface StatCardProps {
  icon: string
  value: number
  label: string
  suffix?: string
}

function StatCard({ icon, value, label, suffix = '' }: StatCardProps) {
  const formattedValue = value.toLocaleString()
  
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-4">
        <span className="text-3xl" aria-hidden="true">
          {icon}
        </span>
        <div>
          <div className="text-2xl font-bold text-white">
            {formattedValue}{suffix}
          </div>
          <div className="text-sm text-white/70">
            {label}
          </div>
        </div>
      </div>
    </div>
  )
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const { totalAgents, activeAgents, completedTasks, overallProgress } = stats

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" role="region" aria-label="Dashboard Statistics">
      <StatCard
        icon="🤖"
        value={totalAgents}
        label="Total Agents"
      />
      <StatCard
        icon="⚡"
        value={activeAgents}
        label="Active Agents"
      />
      <StatCard
        icon="✅"
        value={completedTasks}
        label="Completed Tasks"
      />
      <StatCard
        icon="📊"
        value={overallProgress}
        label="Overall Progress"
        suffix="%"
      />
    </div>
  )
}
