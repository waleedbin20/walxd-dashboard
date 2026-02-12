export interface AgentMemory { id: string; type: string; content: string; timestamp: Date; metadata?: Record<string, unknown> }
export interface AgentObject { id: string; name: string; status: 'pending' | 'in_progress' | 'completed' | 'failed'; progress: number; createdAt: Date; updatedAt: Date }
export interface DashboardData { memories: AgentMemory[]; objects: AgentObject[] }
