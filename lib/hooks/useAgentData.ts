import { useState, useCallback } from 'react';

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'idle' | 'offline' | 'error';
  lastActive: Date;
  tasksCompleted: number;
  avatar?: string;
}

export interface UseAgentDataReturn {
  agents: Agent[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const mockAgents: Agent[] = [
  {
    id: 'agent-001',
    name: 'Alpha Agent',
    role: 'Data Processor',
    status: 'active',
    lastActive: new Date('2026-02-11T10:00:00Z'),
    tasksCompleted: 145,
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=alpha',
  },
  {
    id: 'agent-002',
    name: 'Beta Agent',
    role: 'Task Coordinator',
    status: 'idle',
    lastActive: new Date('2026-02-11T08:30:00Z'),
    tasksCompleted: 89,
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=beta',
  },
  {
    id: 'agent-003',
    name: 'Gamma Agent',
    role: 'System Monitor',
    status: 'active',
    lastActive: new Date('2026-02-11T11:15:00Z'),
    tasksCompleted: 234,
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=gamma',
  },
  {
    id: 'agent-004',
    name: 'Delta Agent',
    role: 'Report Generator',
    status: 'offline',
    lastActive: new Date('2026-02-10T16:45:00Z'),
    tasksCompleted: 67,
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=delta',
  },
];

export function useAgentData(): UseAgentDataReturn {
  const [agents, setAgents] = useState<Agent[]>(mockAgents);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      // For now, just refresh with mock data
      // In the future, this would fetch from an actual API
      setAgents([...mockAgents]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh agent data');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    agents,
    loading,
    error,
    refresh,
  };
}

export default useAgentData;
