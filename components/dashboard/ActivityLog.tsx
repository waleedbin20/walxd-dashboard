'use client'

import React from 'react'

export type ActivityType = 'created' | 'updated' | 'completed'

export interface Activity {
  id: string
  agentName: string
  type: ActivityType
  description: string
  timestamp: string
}

interface ActivityLogProps {
  activities?: Activity[]
  title?: string
}

const activityConfig: Record<ActivityType, { label: string; bgColor: string; textColor: string; icon: string }> = {
  created: {
    label: 'Created',
    bgColor: 'bg-blue-500/30',
    textColor: 'text-blue-200',
    icon: '✨',
  },
  updated: {
    label: 'Updated',
    bgColor: 'bg-amber-500/30',
    textColor: 'text-amber-200',
    icon: '📝',
  },
  completed: {
    label: 'Completed',
    bgColor: 'bg-emerald-500/30',
    textColor: 'text-emerald-200',
    icon: '✅',
  },
}

export function ActivityLog({ activities = [], title = 'Recent Activity' }: ActivityLogProps) {
  const hasActivities = activities.length > 0

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <span className="bg-purple-500/30 text-white text-sm px-3 py-1 rounded-full">
          {activities.length} {activities.length === 1 ? 'activity' : 'activities'}
        </span>
      </div>

      {/* Activity List */}
      {hasActivities ? (
        <div className="max-h-96 overflow-y-auto pr-2 space-y-3 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
          {activities.map((activity) => {
            const config = activityConfig[activity.type]
            return (
              <div
                key={activity.id}
                className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 hover:translate-x-1 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="text-xl flex-shrink-0">{config.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white truncate">
                          {activity.agentName}
                        </span>
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${config.bgColor} ${config.textColor}`}
                        >
                          {config.label}
                        </span>
                      </div>
                      <p className="text-white/80 text-sm truncate">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-white/60 whitespace-nowrap flex-shrink-0">
                    {activity.timestamp}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
            <span className="text-3xl">📋</span>
          </div>
          <p className="text-white/70 font-medium">No recent activity</p>
          <p className="text-white/50 text-sm mt-1">
            Activities will appear here when agents perform actions
          </p>
        </div>
      )}
    </div>
  )
}
