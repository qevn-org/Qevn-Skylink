'use client';

import React from 'react';
import {
  Layers,
  AlertTriangle,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { AssetTable } from '@/components/operations/AssetTable';
import { ActiveIntelligenceCard } from '@/components/operations/ActiveIntelligenceCard';
import { VibrationChart } from '@/components/operations/VibrationChart';

export default function OperationsPage() {
  const { assets, incidentState } = useSimulation();

  const isWarningActive = incidentState !== 'NORMAL' && incidentState !== 'RESOLVED';
  const warningCount = isWarningActive ? 1 : 0;
  const activeInvestigations = isWarningActive ? 1 : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#DDE3E8] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#17212B]">
              Infrastructure Operations
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EDF4F8] text-[#356B8C] border border-[#B8D3E5] font-semibold">
              SECTOR GRID AEMME
            </span>
          </div>
          <p className="text-xs text-[#5F6B76] mt-1">
            Real-time asset health, anomalies and maintenance intelligence.
          </p>
        </div>

        {/* Operational Status Pill */}
        <div className="flex items-center gap-2">
          <div className="text-right font-mono text-[11px]">
            <span className="text-[#89939D]">Fleet Integrity: </span>
            <span className="text-[#3F7D5A] font-bold">99.4% Nominal</span>
          </div>
        </div>
      </div>

      {/* Top-Level KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
        {/* Metric 1: Total Assets */}
        <div className="p-3.5 bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs space-y-1">
          <div className="text-[10px] text-[#89939D] uppercase flex items-center justify-between font-semibold">
            <span>Total Assets</span>
            <Layers className="w-3.5 h-3.5 text-[#89939D]" />
          </div>
          <div className="text-2xl font-bold text-[#17212B]">{assets.length} Assets</div>
          <div className="text-[10px] text-[#5F6B76]">5 High-Tension Pylons</div>
        </div>

        {/* Metric 2: Warnings */}
        <div className="p-3.5 bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs space-y-1">
          <div className="text-[10px] uppercase flex items-center justify-between text-[#89939D] font-semibold">
            <span>Active Warnings</span>
            <AlertTriangle
              className={`w-3.5 h-3.5 ${warningCount > 0 ? 'text-[#B7791F]' : 'text-[#89939D]'}`}
            />
          </div>
          <div
            className={`text-2xl font-bold ${
              warningCount > 0 ? 'text-[#B7791F]' : 'text-[#17212B]'
            }`}
          >
            {warningCount} Warning
          </div>
          <div className="text-[10px] text-[#5F6B76]">
            {warningCount > 0 ? 'Tower 04 (Vibration breach)' : '0 Nodes degraded'}
          </div>
        </div>

        {/* Metric 3: Critical */}
        <div className="p-3.5 bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs space-y-1">
          <div className="text-[10px] text-[#89939D] uppercase flex items-center justify-between font-semibold">
            <span>Critical Outages</span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#3F7D5A]" />
          </div>
          <div className="text-2xl font-bold text-[#17212B]">0 Critical</div>
          <div className="text-[10px] text-[#3F7D5A] font-medium">Zero grid outages</div>
        </div>

        {/* Metric 4: Active Investigations */}
        <div className="p-3.5 bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs space-y-1">
          <div className="text-[10px] text-[#89939D] uppercase flex items-center justify-between font-semibold">
            <span>AI Investigations</span>
            <Cpu className="w-3.5 h-3.5 text-[#356B8C]" />
          </div>
          <div className="text-2xl font-bold text-[#17212B]">
            {activeInvestigations} Active
          </div>
          <div className="text-[10px] text-[#356B8C] font-medium">
            {activeInvestigations > 0 ? 'INV-2026-0047 Orchestrating' : 'Standby mode'}
          </div>
        </div>
      </div>

      {/* Primary Asset Table */}
      <AssetTable />

      {/* Active Intelligence Callout Banner */}
      <ActiveIntelligenceCard />

      {/* Vibration Engineering Trend Chart */}
      <VibrationChart />
    </div>
  );
}
