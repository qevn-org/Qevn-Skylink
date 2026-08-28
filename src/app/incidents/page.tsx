'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { StatusBadge } from '@/components/common/StatusBadge';

export default function IncidentsPage() {
  const { incident, incidentState } = useSimulation();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#17212B]">
              Infrastructure Incidents
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EDF4F8] text-[#356B8C] border border-[#B8D3E5] font-semibold">
              TELEMETRY ANOMALIES
            </span>
          </div>
          <p className="text-xs text-[#5F6B76] mt-1">
            Real-time incident log and autonomous RAG investigation workspaces.
          </p>
        </div>
      </div>

      {/* Incidents Table / Card List */}
      <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs overflow-hidden">
        <div className="p-4 border-b border-[#DDE3E8] flex items-center justify-between bg-[#F8FAFC]">
          <h3 className="text-sm font-semibold text-[#17212B]">Active & Historical Incidents</h3>
          <span className="text-[10px] font-mono text-[#89939D]">1 ACTIVE INCIDENT RECORD</span>
        </div>

        <div className="divide-y divide-[#DDE3E8]">
          {/* Active Incident INV-2026-0047 */}
          <div className="p-5 hover:bg-[#F8FAFC] transition-colors flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-[#B7791F]">
                  {incident.id}
                </span>
                <span className="text-[#DDE3E8]">•</span>
                <span className="text-xs font-semibold text-[#17212B]">
                  {incident.assetName} — {incident.component}
                </span>
                <StatusBadge status={incidentState} size="sm" />
              </div>

              <p className="text-xs text-[#5F6B76] max-w-2xl leading-relaxed">
                {incident.title}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#89939D]">
                <span className="flex items-center gap-1 text-[#5F6B76]">
                  <Clock className="w-3 h-3 text-[#89939D]" />
                  Detected: {incident.detectedAt}
                </span>
                <span>Severity: <strong className="text-[#17212B]">{incident.severity}</strong></span>
                <span>Health: <strong className="text-[#B7791F]">{incident.healthScore}/100</strong></span>
                <span>Target SLA: <strong className="text-[#17212B]">{incident.recommendedInspectionWindow}</strong></span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href={`/incidents/${incident.id}`}
                className="flex items-center gap-1.5 px-4 py-2 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-semibold font-mono tracking-wide transition-colors shadow-xs"
              >
                <span>Investigation Workspace</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Historical Incident Reference INC-2026-0019 */}
          <div className="p-5 bg-[#F8FAFC]/60 opacity-80 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex items-center gap-2.5">
                <span className="font-bold text-[#5F6B76]">INC-2026-0019</span>
                <span className="text-[#DDE3E8]">•</span>
                <span className="text-[#5F6B76]">Tower 02 — Vibration Trip & Line Disconnect</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#FFFFFF] text-[#89939D] border border-[#DDE3E8]">
                  ARCHIVED / RESOLVED
                </span>
              </div>
              <p className="text-[11px] text-[#89939D]">
                Historical failure precedent. Outer raceway fatigue resulted in line trip. Replaced bearing assembly.
              </p>
              <div className="text-[10px] text-[#89939D]">
                Logged: 2026-03-04 • Closed by Operations Review Board
              </div>
            </div>
            <span className="text-[11px] font-mono text-[#89939D]">Resolved Record</span>
          </div>
        </div>
      </div>
    </div>
  );
}
