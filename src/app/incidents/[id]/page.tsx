'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  FileCheck2,
  ArrowRight,
} from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { StatusBadge } from '@/components/common/StatusBadge';
import { SignalIntelligencePanel } from '@/components/incident/SignalIntelligencePanel';
import { AgentInvestigationTimeline } from '@/components/incident/AgentInvestigationTimeline';
import { AgentStatusGrid } from '@/components/incident/AgentStatusGrid';
import { TraceableEvidenceCards } from '@/components/incident/TraceableEvidenceCards';
import { AIAssessmentPanel } from '@/components/incident/AIAssessmentPanel';

export default function IncidentDetailPage() {
  const params = useParams();
  const incidentId = (params?.id as string) || 'INV-2026-0047';
  const { incident, incidentState, setIsEngineeringModalOpen } = useSimulation();

  const isApproved =
    incidentState === 'APPROVED' ||
    incidentState === 'WORK_ORDER_CREATED' ||
    incidentState === 'TECHNICIAN_ASSIGNED' ||
    incidentState === 'INSPECTION_IN_PROGRESS' ||
    incidentState === 'INSPECTION_COMPLETED' ||
    incidentState === 'RESOLVED';

  return (
    <div className="space-y-6">
      {/* Navigation Breadcrumb & Incident Header */}
      <div className="space-y-3 border-b border-[#DDE3E8] pb-4">
        <div className="flex items-center gap-2 text-xs font-mono text-[#5F6B76]">
          <Link
            href="/incidents"
            className="hover:text-[#17212B] flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Incidents Registry</span>
          </Link>
          <span className="text-[#89939D]">/</span>
          <span className="text-[#17212B] font-bold">{incidentId}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold tracking-tight text-[#17212B]">
                Incident Investigation
              </h1>
              <span className="font-mono text-sm font-bold text-[#B7791F] px-2 py-0.5 rounded bg-[#FDF6EA] border border-[#F3DCB1]">
                {incidentId}
              </span>
              <StatusBadge status={incidentState} size="sm" />
            </div>
            <div className="flex items-center gap-3 text-xs font-mono text-[#5F6B76] mt-1">
              <span className="text-[#17212B] font-semibold">{incident.assetName}</span>
              <span className="text-[#89939D]">•</span>
              <span>Component: <strong className="text-[#356B8C]">{incident.component}</strong></span>
              <span className="text-[#89939D]">•</span>
              <span>Priority: <strong className="text-[#B7791F]">HIGH PRIORITY</strong></span>
            </div>
          </div>

          {/* Quick Action in Header */}
          <div className="flex items-center gap-3">
            {isApproved ? (
              <Link
                href="/work-orders/WO-2026-0047"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-mono font-semibold transition-colors shadow-xs"
              >
                <span>View Work Order WO-2026-0047</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <button
                onClick={() => setIsEngineeringModalOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-semibold tracking-wide transition-colors shadow-xs"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Review & Approve Maintenance</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Multi-Agent Architecture Status Ribbon */}
      <AgentStatusGrid />

      {/* 3-COLUMN WORKSPACE: LEFT Telemetry, CENTER Investigation, RIGHT Evidence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT COLUMN: Signal Intelligence (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <SignalIntelligencePanel />
        </div>

        {/* CENTER COLUMN: Agent Investigation Timeline (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <AgentInvestigationTimeline />
        </div>

        {/* RIGHT COLUMN: Traceable Evidence Supporting Assessment (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <TraceableEvidenceCards />
        </div>
      </div>

      {/* AI Assessment, Probable Causes & Human-in-the-Loop Action Panel */}
      <AIAssessmentPanel />
    </div>
  );
}
