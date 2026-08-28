'use client';

import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { cn } from '@/lib/utils';

export function TraceableEvidenceCards() {
  const { evidenceList, openEvidenceDrawer } = useSimulation();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-2">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#356B8C]" />
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#17212B]">
            Evidence Supporting Assessment
          </h4>
        </div>
        <span className="text-[10px] font-mono text-[#89939D]">RAG CORPUS VERIFIED</span>
      </div>

      <div className="space-y-3">
        {evidenceList.map((ev) => {
          const isHist = ev.category === 'Historical behaviour';
          const isSignal = ev.category === 'Correlated signal';

          return (
            <div
              key={ev.id}
              className="p-3.5 rounded bg-[#FFFFFF] border border-[#DDE3E8] hover:border-[#B8D3E5] transition-colors space-y-2.5 shadow-xs"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span
                  className={cn(
                    'px-1.5 py-0.5 rounded font-semibold uppercase border',
                    isHist
                      ? 'bg-[#EDF4F8] text-[#356B8C] border-[#D1E3EF]'
                      : isSignal
                      ? 'bg-[#FDF6EA] text-[#B7791F] border-[#F3DCB1]'
                      : 'bg-[#EAF4EE] text-[#3F7D5A] border-[#C2E2CC]'
                  )}
                >
                  {ev.category}
                </span>
                <span className="text-[#3F7D5A] font-semibold">{ev.relevanceScore}% Vector Match</span>
              </div>

              {/* Summary Statement */}
              <p className="text-xs font-medium text-[#17212B] leading-snug">
                {ev.summary}
              </p>

              {/* Source Reference & Action Button */}
              <div className="pt-2 border-t border-[#F1F5F8] flex items-center justify-between text-xs font-mono">
                <div className="truncate pr-2">
                  <span className="text-[10px] text-[#89939D] block uppercase">Source Document</span>
                  <span className="text-[#5F6B76] font-semibold text-[11px] truncate block">
                    {ev.documentTitle}
                  </span>
                </div>
                <button
                  onClick={() => openEvidenceDrawer(ev)}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EDF4F8] hover:bg-[#D1E3EF] text-[#356B8C] hover:text-[#2C5B77] border border-[#B8D3E5] text-[11px] font-mono font-semibold transition-colors"
                >
                  <span>[View source]</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
