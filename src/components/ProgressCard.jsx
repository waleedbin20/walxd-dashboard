import React from 'react'
import './ProgressCard.css'

const ProgressCard = ({ title, currentDay, totalDays }) => {
  const progress = (currentDay / totalDays) * 100
  
  return (
    <div className="progress-card glass-card">
      <h2 className="card-title">{title}</h2>
      
      <div className="progress-container">
        <div className="progress-bar-wrapper">
          <div className="progress-bar" style={{width: `${progress}%`}}>
            <span className="progress-label">{Math.round(progress)}%</span>
          </div>
        </div>
        
        <div className="progress-info">
          <span>Day {currentDay} of {totalDays}</span>
          <span>{totalDays - currentDay} days remaining</span>
        </div>
      </div>
      
      <div className="milestones">
        <h3 className="section-title">Campaign Milestones</h3>
        <div className="milestone-list">
          <div className="milestone-item active">
            <span className="milestone-icon">✓</span>
            <span>Campaign launched</span>
          </div>
          <div className="milestone-item">
            <span className="milestone-icon">○</span>
            <span>First 10 posts (Day 10)</span>
          </div>
          <div className="milestone-item">
            <span className="milestone-icon">○</span>
            <span>Mid-campaign review (Day 15)</span>
          </div>
          <div className="milestone-item">
            <span className="milestone-icon">○</span>
            <span>Goal: 1-3 leads (Day 30)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressCard
