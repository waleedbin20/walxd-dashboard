'use client'

import React from 'react'

interface MemorySection {
  id: string
  label: string
  icon: string
  content: string
  timestamp: string
}

interface AgentMemoryCardProps {
  title?: string
  sections?: MemorySection[]
}

const defaultSections: MemorySection[] = [
  { id: 'context', label: 'Context', icon: '🧠', content: 'Current session context and user preferences', timestamp: '2 mins ago' },
  { id: 'tasks', label: 'Active Tasks', icon: '⚡', content: '3 pending tasks, 1 in progress', timestamp: '5 mins ago' },
  { id: 'knowledge', label: 'Knowledge Base', icon: '📚', content: 'Project patterns and conventions learned', timestamp: '1 hour ago' },
  { id: 'preferences', label: 'Preferences', icon: '⚙️', content: 'User communication style and timezone', timestamp: 'Yesterday' }
]

export function AgentMemoryCard({ title = 'Agent Memory', sections = defaultSections }: AgentMemoryCardProps) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <span className="bg-purple-500/30 text-white text-sm px-3 py-1 rounded-full">
          {sections.length} sections
        </span>
      </div>
      
      <div className="flex flex-col gap-4">
        {sections.map((section) => (
          <div 
            key={section.id} 
            className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 hover:translate-x-1 transition-all duration-200"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xl">{section.icon}</span>
              <span className="font-semibold text-white flex-1">{section.label}</span>
              <span className="text-xs text-white/60 italic">{section.timestamp}</span>
            </div>
            <p className="text-white/80 text-sm pl-8">{section.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
