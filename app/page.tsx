import { AgentMemoryCard } from '@/components/dashboard/AgentMemoryCard'
import { AgentObjectsList } from '@/components/dashboard/AgentObjectsList'
import { AgentData } from '@/components/dashboard/AgentObjectCard'
import { ActivityLog, Activity } from '@/components/dashboard/ActivityLog'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { DashboardStats } from '@/components/dashboard/DashboardStats'

const dashboardStats = {
  totalAgents: 3,
  activeAgents: 1,
  completedTasks: 11,
  overallProgress: 55,
}

const sampleAgents: AgentData[] = [
  {
    id: 'agent-1',
    name: 'Data Sync Agent',
    status: 'in-progress',
    progress: 65,
    tasksCompleted: 3,
    tasksTotal: 5,
  },
  {
    id: 'agent-2',
    name: 'Analytics Agent',
    status: 'completed',
    progress: 100,
    tasksCompleted: 8,
    tasksTotal: 8,
  },
  {
    id: 'agent-3',
    name: 'Report Generator',
    status: 'pending',
    progress: 0,
    tasksCompleted: 0,
    tasksTotal: 4,
  },
]

const sampleActivities: Activity[] = [
  {
    id: 'act-1',
    agentName: 'Data Sync Agent',
    type: 'completed',
    description: 'Synced 1,245 records to database',
    timestamp: '2 mins ago',
  },
  {
    id: 'act-2',
    agentName: 'Analytics Agent',
    type: 'updated',
    description: 'Refreshed dashboard metrics',
    timestamp: '15 mins ago',
  },
  {
    id: 'act-3',
    agentName: 'Report Generator',
    type: 'created',
    description: 'Generated weekly summary report',
    timestamp: '1 hour ago',
  },
  {
    id: 'act-4',
    agentName: 'System Monitor',
    type: 'completed',
    description: 'Health check completed - all green',
    timestamp: '2 hours ago',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-indigo-900 dark:via-purple-900 dark:to-slate-900 transition-colors duration-300 ease-in-out">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Walxd Dashboard</h1>
          <p className="mt-4 text-white/80">Agent memory and activity dashboard</p>
        </div>
        <ThemeToggle />
      </div>

      <div className="mt-8">
        <DashboardStats stats={dashboardStats} />
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AgentMemoryCard />
        <ActivityLog activities={sampleActivities} />
        <div className="md:col-span-2 lg:col-span-3">
          <AgentObjectsList agents={sampleAgents} />
        </div>
      </div>
    </main>
  )
}
