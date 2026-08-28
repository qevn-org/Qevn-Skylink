'use client';

import React, { useState } from 'react';
import { Play, RotateCcw, FastForward, CheckCircle, ChevronDown } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { IncidentState } from '@/lib/types';
import { cn } from '@/lib/utils';

export function DemoController() {
  const {
    incidentState,
    isSimulatingLive,
    simulateAnomalyLive,
    resetDemo,
    jumpToState,
  } = useSimulation();

  const [isOpen, setIsOpen] = useState(false);

  const stateLabels: { state: IncidentState; label: string }[] = [
    { state: 'NORMAL', label: '1. All Operational (Clean Baseline)' },
    { state: 'ANOMALY_DETECTED', label: '2. Anomaly Detected (Tower 04 Spike)' },
    { state: 'INVESTIGATION_RUNNING', label: '3. AI Investigation Running' },
    { state: 'AWAITING_ENGINEER_APPROVAL', label: '4. Awaiting Engineer Approval (Default)' },
    { state: 'WORK_ORDER_CREATED', label: '5. Work Order Created (WO-0047)' },
    { state: 'TECHNICIAN_ASSIGNED', label: '6. Technician Assigned' },
    { state: 'INSPECTION_IN_PROGRESS', label: '7. Inspection In Progress' },
    { state: 'RESOLVED', label: '8. Inspection Completed / Resolved' },
  ];

  return (
    <div className="flex items-center gap-1 bg-[#F8FAFC] border border-[#DDE3E8] rounded p-1 text-xs">
      <span className="text-[10px] font-mono text-[#89939D] px-1.5 font-semibold uppercase">
        Demo:
      </span>

      {/* Simulate Anomaly Live */}
      <button
        onClick={simulateAnomalyLive}
        disabled={isSimulatingLive}
        className={cn(
          'flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-colors border',
          isSimulatingLive
            ? 'bg-[#FDF6EA] text-[#B7791F] border-[#F3DCB1]'
            : 'bg-[#FFFFFF] hover:bg-[#F1F5F8] text-[#17212B] border-[#DDE3E8]'
        )}
        title="Simulate Tower 04 anomaly and run AI agents in real time"
      >
        <Play className={cn('w-3 h-3 text-[#B7791F]', isSimulatingLive && 'animate-spin')} />
        <span>{isSimulatingLive ? 'Simulating...' : 'Simulate Anomaly'}</span>
      </button>

      {/* Reset Incident */}
      <button
        onClick={resetDemo}
        className="flex items-center gap-1 px-2 py-1 rounded bg-[#FFFFFF] hover:bg-[#F1F5F8] text-[#5F6B76] hover:text-[#17212B] border border-[#DDE3E8] text-[11px] font-medium transition-colors"
        title="Reset demo back to initial state"
      >
        <RotateCcw className="w-3 h-3 text-[#5F6B76]" />
        <span>Reset</span>
      </button>

      {/* Quick Stage Dropdown */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#FFFFFF] hover:bg-[#F1F5F8] text-[#5F6B76] hover:text-[#17212B] border border-[#DDE3E8] text-[11px] font-mono transition-colors"
        >
          <FastForward className="w-3 h-3 text-[#356B8C]" />
          <span className="max-w-[120px] truncate">
            {stateLabels.find((s) => s.state === incidentState)?.label.split('.')[1] || incidentState}
          </span>
          <ChevronDown className="w-3 h-3 opacity-60" />
        </button>

        {isOpen && (
          <div className="absolute left-0 mt-1 w-64 bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-lg py-1 z-50">
            <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-[#89939D] border-b border-[#DDE3E8]">
              Direct Lifecycle Jump
            </div>
            {stateLabels.map((item) => (
              <button
                key={item.state}
                onClick={() => {
                  jumpToState(item.state);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full text-left px-3 py-1.5 text-xs font-mono flex items-center justify-between transition-colors',
                  incidentState === item.state
                    ? 'bg-[#EDF4F8] text-[#356B8C] font-semibold'
                    : 'text-[#5F6B76] hover:bg-[#F8FAFC] hover:text-[#17212B]'
                )}
              >
                <span>{item.label}</span>
                {incidentState === item.state && <CheckCircle className="w-3 h-3 text-[#356B8C]" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
