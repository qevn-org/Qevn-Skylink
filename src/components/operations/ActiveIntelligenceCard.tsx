'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Cpu, Clock, Activity, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { StatusBadge } from '@/components/common/StatusBadge';

export function ActiveIntelligenceCard() {
  const { incident, incidentState, agentSteps, agentsStatus } = useSimulation();

  const isResolved = incidentState === 'RESOLVED' || incidentState === 'INSPECTION_COMPLETED';
  const isNormal = incidentState === 'NORMAL';

  if (isNormal) {
    return (
      <div className="p-4 bg-[#FFFFFF] border border-[#DDE3E8] rounded flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#EAF4EE] border border-[#C2E2CC] flex items-center justify-center text-[#3F7D5A]">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-[#17212B]">
              Continuous Telemetry Stream — Nominal
            </div>
            <div className="text-[11px] text-[#5F6B76] font-mono">
              All 5 monitored pylons within ISO 10816 vibration tolerance limits (&lt; 3.5 mm/s).
            </div>
          </div>
        </div>
        <span className="text-[10px] font-mono px-2 py-1 rounded bg-[#EAF4EE] text-[#3F7D5A] border border-[#C2E2CC] font-semibold">
          ● REAL-TIME MONITORING ACTIVE
        </span>
      </div>
    );
  }

  const activeAgent =
    agentsStatus.find((a) => a.status === 'active')?.name ||
    (isResolved ? 'Maintenance Agent (Completed)' : 'Maintenance Agent (Awaiting Approval)');

  return (
    <div className="p-5 bg-[#FFFFFF] border border-[#DDE3E8] rounded relative overflow-hidden shadow-xs border-l-4 border-l-[#B7791F]">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Left: Incident info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#89939D] font-semibold">
              Active Intelligence
            </span>
            <span className="text-[#DDE3E8]">•</span>
            <span className="font-mono text-xs font-bold text-[#B7791F]">
              INCIDENT {incident.id}
            </span>
            <StatusBadge status={incidentState} size="sm" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#17212B] flex items-center gap-2">
              <span>{incident.assetName} / {incident.component}</span>
            </h3>
            <p className="text-xs text-[#5F6B76] mt-0.5">
              Abnormal vibration pattern detected (+17.8% over 36h). Thermal correlation confirmed.
            </p>
          </div>

          {/* Key metadata chips */}
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#5F6B76] pt-1">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#89939D]" />
              <span>Detected: {incident.detectedAt.split(' ')[1]}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-[#B7791F]" />
              <span>Severity: <strong className="text-[#17212B]">{incident.severity}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#356B8C]" />
              <span>Current Agent: <strong className="text-[#356B8C]">{activeAgent}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#3F7D5A]" />
              <span>Progress: <strong className="text-[#17212B]">{agentSteps.length} / 7 Steps</strong></span>
            </div>
          </div>
        </div>

        {/* Right: CTA button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={`/incidents/${incident.id}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-semibold tracking-wide transition-colors shadow-xs"
          >
            <span>View Investigation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
