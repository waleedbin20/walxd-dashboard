import { renderHook, waitFor, act } from '@testing-library/react';
import { useAgentData, Agent } from '@/lib/hooks/useAgentData';

describe('useAgentData', () => {
  it('should return initial agents array with 4 mock agents', () => {
    const { result } = renderHook(() => useAgentData());
    
    expect(result.current.agents).toHaveLength(4);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('should return agents with correct structure', () => {
    const { result } = renderHook(() => useAgentData());
    
    const agent: Agent = result.current.agents[0];
    expect(agent).toHaveProperty('id');
    expect(agent).toHaveProperty('name');
    expect(agent).toHaveProperty('role');
    expect(agent).toHaveProperty('status');
    expect(agent).toHaveProperty('lastActive');
    expect(agent).toHaveProperty('tasksCompleted');
    expect(agent).toHaveProperty('avatar');
  });

  it('should have valid status values', () => {
    const { result } = renderHook(() => useAgentData());
    const validStatuses = ['active', 'idle', 'offline', 'error'];
    
    result.current.agents.forEach((agent: Agent) => {
      expect(validStatuses).toContain(agent.status);
    });
  });

  it('should have unique agent IDs', () => {
    const { result } = renderHook(() => useAgentData());
    const ids = result.current.agents.map((agent: Agent) => agent.id);
    const uniqueIds = new Set(ids);
    
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should set loading to true when refresh is called', async () => {
    const { result } = renderHook(() => useAgentData());
    
    act(() => {
      result.current.refresh();
    });
    
    expect(result.current.loading).toBe(true);
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });

  it('should complete refresh and maintain agents data', async () => {
    const { result } = renderHook(() => useAgentData());
    
    await act(async () => {
      await result.current.refresh();
    });
    
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.agents).toHaveLength(4);
  });

  it('should return a refresh function', () => {
    const { result } = renderHook(() => useAgentData());
    
    expect(typeof result.current.refresh).toBe('function');
  });

  it('should have agents with positive tasksCompleted', () => {
    const { result } = renderHook(() => useAgentData());
    
    result.current.agents.forEach((agent: Agent) => {
      expect(agent.tasksCompleted).toBeGreaterThanOrEqual(0);
    });
  });

  it('should include expected mock agents', () => {
    const { result } = renderHook(() => useAgentData());
    const agentNames = result.current.agents.map((agent: Agent) => agent.name);
    
    expect(agentNames).toContain('Alpha Agent');
    expect(agentNames).toContain('Beta Agent');
    expect(agentNames).toContain('Gamma Agent');
    expect(agentNames).toContain('Delta Agent');
  });
});
