'use client';

import React from 'react';
import { Check, Cpu } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { cn } from '@/lib/utils';

export function AgentStatusGrid() {
  const { agentsStatus } = useSimulation();

  return (
    <div className="p-4 bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs space-y-3">
      <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-3.5 h-3.5 text-[#356B8C]" />
          <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#17212B]">
            Multi-Agent Orchestration Status
          </h4>
        </div>
        <span className="text-[10px] font-mono text-[#89939D]">5 SPECIALIZED AGENTS</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
        {agentsStatus.map((agent) => {
          const isCompleted = agent.status === 'completed';
          const isActive = agent.status === 'active';

          return (
            <div
              key={agent.name}
              className={cn(
                'p-2.5 rounded border text-xs font-mono space-y-1 transition-colors',
                isActive
                  ? 'bg-[#EDF4F8] border-[#B8D3E5]'
                  : isCompleted
                  ? 'bg-[#F8FAFC] border-[#DDE3E8]'
                  : 'bg-[#F8FAFC]/50 border-[#EAEFF3] opacity-70'
              )}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-bold text-[#17212B] truncate">{agent.name}</span>
                {isCompleted ? (
                  <span className="text-[#3F7D5A] flex items-center gap-0.5 text-[10px]">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                ) : isActive ? (
                  <span className="text-[#356B8C] flex items-center gap-0.5 text-[10px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#356B8C]" />
                  </span>
                ) : (
                  <span className="text-[#89939D]">○</span>
                )}
              </div>

              <div className="text-[9px] text-[#89939D] leading-tight line-clamp-1">
                {agent.role}
              </div>

              <div className="text-[10px] font-mono pt-1 border-t border-[#DDE3E8]/60">
                {isCompleted ? (
                  <span className="text-[#3F7D5A] font-medium">Completed</span>
                ) : isActive ? (
                  <span className="text-[#B7791F] font-medium">Awaiting Engineer Approval</span>
                ) : (
                  <span className="text-[#89939D]">Pending</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
