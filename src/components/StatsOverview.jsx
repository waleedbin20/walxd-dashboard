import React from 'react'
import './StatsOverview.css'

const StatsOverview = ({ currentDay, totalDays }) => {
  const progress = (currentDay / totalDays) * 100
  
  const stats = [
    {
      label: 'Campaign Day',
      value: `${currentDay}/${totalDays}`,
      icon: '📅',
      color: '#3b82f6'
    },
    {
      label: 'Posts Published',
      value: '0',
      icon: '📝',
      color: '#8b5cf6'
    },
    {
      label: 'Total Engagement',
      value: '0',
      icon: '💬',
      color: '#ec4899'
    },
    {
      label: 'Leads Generated',
      value: '0/3',
      icon: '🎯',
      color: '#10b981'
    }
  ]
  
  return (
    <div className="stats-overview">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card glass-card" style={{'--stat-color': stat.color}}>
          <span className="stat-icon">{stat.icon}</span>
          <div className="stat-content">
            <p className="stat-label">{stat.label}</p>
            <p className="stat-value">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsOverview
