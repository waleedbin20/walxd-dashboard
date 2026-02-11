import { AgentMemoryCard } from '@/components/dashboard/AgentMemoryCard'

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <h1 className="text-3xl font-bold text-white">Walxd Dashboard</h1>
      <p className="mt-4 text-white/80">Agent memory and activity dashboard</p>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AgentMemoryCard />
      </div>
    </main>
  )
}
