import { AgentMemory, AgentObject, DashboardData } from '@/lib/types'
describe('Type Definitions', () => {
  it('AgentMemory interface should be valid', () => {
    const memory: AgentMemory = { id: '1', type: 'conversation', content: 'Test', timestamp: new Date() }
    expect(memory).toHaveProperty('id')
    expect(memory).toHaveProperty('type')
    expect(memory).toHaveProperty('content')
  })
  it('AgentObject interface should be valid', () => {
    const obj: AgentObject = { id: '1', name: 'Test', status: 'in_progress', progress: 50, createdAt: new Date(), updatedAt: new Date() }
    expect(obj).toHaveProperty('id')
    expect(obj).toHaveProperty('status')
  })
  it('DashboardData interface should be valid', () => {
    const data: DashboardData = { memories: [], objects: [] }
    expect(Array.isArray(data.memories)).toBe(true)
    expect(Array.isArray(data.objects)).toBe(true)
  })
})
