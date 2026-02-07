import { useState, useEffect } from 'react'
import './App.css'
import DashboardHeader from './components/DashboardHeader'
import ProgressCard from './components/ProgressCard'
import LinkedInDrafts from './components/LinkedInDrafts'
import StatsOverview from './components/StatsOverview'

function App() {
  const [currentDay, setCurrentDay] = useState(1)
  const [totalDays] = useState(30)

  return (
    <div className="app-container">
      <div className="glass-background"></div>
      
      <div className="content-wrapper">
        <DashboardHeader />
        
        <StatsOverview 
          currentDay={currentDay}
          totalDays={totalDays}
        />
        
        <div className="grid-layout">
          <ProgressCard 
            title="Campaign Progress"
            currentDay={currentDay}
            totalDays={totalDays}
          />
          
          <LinkedInDrafts currentDay={currentDay} />
        </div>
      </div>
    </div>
  )
}

export default App
