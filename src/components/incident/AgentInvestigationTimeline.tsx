'use client';

import React from 'react';
import { Cpu, CheckCircle2, CircleDot, ExternalLink } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { cn } from '@/lib/utils';

export function AgentInvestigationTimeline() {
  const { agentSteps, openEvidenceDrawer } = useSimulation();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#356B8C]" />
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#17212B]">
            Autonomous Agent Investigation Timeline
          </h4>
        </div>
        <span className="text-[10px] font-mono text-[#3F7D5A] flex items-center gap-1 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3F7D5A]" />
          ACTIVE ORCHESTRATION
        </span>
      </div>

      <div className="relative pl-6 space-y-3.5 before:absolute before:left-2 before:top-2.5 before:bottom-2.5 before:w-px before:bg-[#DDE3E8]">
        {agentSteps.map((step) => {
          const isCompleted = step.status === 'completed';
          const isActive = step.status === 'active';

          return (
            <div key={step.id} className="relative group">
              {/* Timeline Marker Dot */}
              <div
                className={cn(
                  'absolute -left-6 top-1 w-4 h-4 rounded-full border flex items-center justify-center transition-colors bg-[#FFFFFF]',
                  isCompleted
                    ? 'border-[#3F7D5A] text-[#3F7D5A]'
                    : isActive
                    ? 'border-[#356B8C] text-[#356B8C] ring-2 ring-[#EDF4F8]'
                    : 'border-[#DDE3E8] text-[#89939D]'
                )}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-2.5 h-2.5" />
                ) : (
                  <CircleDot className="w-2.5 h-2.5" />
                )}
              </div>

              {/* Step Card */}
              <div
                className={cn(
                  'p-3.5 rounded border transition-all shadow-xs',
                  isActive
                    ? 'bg-[#FFFFFF] border-[#356B8C] ring-1 ring-[#EDF4F8]'
                    : 'bg-[#FFFFFF] border-[#DDE3E8]'
                )}
              >
                {/* Step Header */}
                <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-[#89939D] font-semibold">{step.time}</span>
                    <span className="text-[#DDE3E8]">•</span>
                    <span className="text-[#356B8C] font-bold">{step.agentName}</span>
                  </div>
                  {step.badge && (
                    <span className="px-1.5 py-0.2 rounded bg-[#F8FAFC] text-[#5F6B76] border border-[#DDE3E8] font-medium">
                      {step.badge}
                    </span>
                  )}
                </div>

                {/* Step Title */}
                <div className="mt-1 font-mono text-xs font-bold text-[#17212B] tracking-wide">
                  {step.title}
                </div>

                {/* Step Detail Description */}
                <p className="mt-1 text-xs text-[#5F6B76] leading-relaxed">
                  {step.detail}
                </p>

                {/* Optional Evidence Link */}
                {step.evidenceRefId && (
                  <div className="mt-2 pt-2 border-t border-[#F1F5F8] flex items-center justify-between">
                    <button
                      onClick={() => openEvidenceDrawer(step.evidenceRefId!)}
                      className="text-[11px] font-mono text-[#356B8C] hover:text-[#2C5B77] flex items-center gap-1 font-semibold transition-colors"
                    >
                      <span>View Correlated Evidence</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                    <span className="text-[10px] font-mono text-[#89939D]">
                      RAG Verified
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
