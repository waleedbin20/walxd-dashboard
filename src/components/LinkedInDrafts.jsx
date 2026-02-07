import React, { useState } from 'react'
import './LinkedInDrafts.css'

const LinkedInDrafts = ({ currentDay }) => {
  const [selectedDraft, setSelectedDraft] = useState(null)
  
  // Mock draft data - will be replaced with real data from API
  const drafts = [
    {
      day: 1,
      date: '2026-02-08',
      theme: 'Operational Efficiency',
      status: 'ready',
      preview: 'Is your team wasting hours on repetitive tasks? Here\'s a 3-step fix...',
      content: `𝗜𝘀 𝘆𝗼𝘂𝗿 𝘁𝗲𝗮𝗺 𝘄𝗮𝘀𝘁𝗶𝗻𝗴 𝗵𝗼𝘂𝗿𝘀 𝗼𝗻 𝗿𝗲𝗽𝗲𝘁𝗶𝘁𝗶𝘃𝗲 𝘁𝗮𝘀𝗸𝘀? 𝗛𝗲𝗿𝗲'𝘀 𝗮 𝟯-𝘀𝘁𝗲𝗽 𝗳𝗶𝘅.

Last month, I worked with a manufacturing COO whose team was drowning in manual invoice processing.

15 people.
45 hours a month on data entry alone.

Sound familiar?

Here's what we did:

𝟭. 𝗔𝘂𝗱𝗶𝘁 𝘁𝗵𝗲 𝘄𝗼𝗿𝗸𝗳𝗹𝗼𝘄
We mapped every step. Took 1 hour.
Found 3 bottlenecks eating 80% of the time.

𝟮. 𝗔𝘂𝘁𝗼𝗺𝗮𝘁𝗲 𝘁𝗵𝗲 𝗿𝗲𝗽𝗲𝘁𝗶𝘁𝗶𝘃𝗲 𝗽𝗮𝗿𝘁𝘀
Used simple workflow automation (no fancy AI needed).
Setup took 2 days.

𝟯. 𝗧𝗿𝗮𝗶𝗻 𝗮𝗻𝗱 𝗶𝘁𝗲𝗿𝗮𝘁𝗲
Showed the team the new flow, gathered feedback, adjusted.
Total time: 1 week.

Result?
📉 80% reduction in manual entry time.
⚡ The team now focuses on exception handling and strategic work.

The lesson?

You don't need a complete overhaul.

Identify the 20% of tasks eating 80% of your time.
Fix those first.

Which step could save your team the most time? 👇

#OperationalExcellence #ProcessImprovement #WorkflowAutomation`
    }
  ]
  
  return (
    <div className="linkedin-drafts glass-card">
      <h2 className="card-title">LinkedIn Drafts</h2>
      
      <div className="drafts-list">
        {drafts.map((draft) => (
          <div 
            key={draft.day}
            className={`draft-item ${draft.day === currentDay ? 'current' : ''}`}
            onClick={() => setSelectedDraft(draft)}
          >
            <div className="draft-header">
              <span className="draft-day">Day {draft.day}</span>
              <span className={`draft-status ${draft.status}`}>
                {draft.status === 'ready' && '✓ Ready'}
                {draft.status === 'posted' && '📝 Posted'}
                {draft.status === 'draft' && '⏳ Draft'}
              </span>
            </div>
            <p className="draft-theme">{draft.theme}</p>
            <p className="draft-preview">{draft.preview}</p>
          </div>
        ))}
        
        {drafts.length < 30 && (
          <div className="draft-item placeholder">
            <p className="placeholder-text">More drafts coming soon...</p>
          </div>
        )}
      </div>
      
      {selectedDraft && (
        <div className="draft-modal" onClick={() => setSelectedDraft(null)}>
          <div className="draft-modal-content glass-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedDraft(null)}>×</button>
            <h3>Day {selectedDraft.day} - {selectedDraft.theme}</h3>
            <div className="draft-full-content">
              <pre>{selectedDraft.content}</pre>
            </div>
            <div className="draft-actions">
              <button className="btn-primary">Copy to Clipboard</button>
              <button className="btn-secondary">Mark as Posted</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LinkedInDrafts
