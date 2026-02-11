import { AgentMemoryCard } from '@/components/dashboard/AgentMemoryCard'
import { AgentObjectsList } from '@/components/dashboard/AgentObjectsList'
import { AgentData } from '@/components/dashboard/AgentObjectCard'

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

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <h1 className="text-3xl font-bold text-white">Walxd Dashboard</h1>
      <p className="mt-4 text-white/80">Agent memory and activity dashboard</p>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AgentMemoryCard />
        <div className="md:col-span-2">
          <AgentObjectsList agents={sampleAgents} />
        </div>
      </div>
    </main>
  )
}
