'use client';

import React from 'react';
import {
  Printer,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Activity,
  Cpu,
  Wrench,
  Download,
} from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';

export function MaintenanceReportView() {
  const { incident, workOrder, inspectionSubmission, incidentState } = useSimulation();

  const handlePrint = () => {
    window.print();
  };

  const isResolved =
    incidentState === 'RESOLVED' ||
    incidentState === 'INSPECTION_COMPLETED' ||
    Boolean(inspectionSubmission);

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* Top Action Header */}
      <div className="flex items-center justify-between no-print">
        <div>
          <h2 className="text-sm font-semibold text-[#17212B]">
            Formal Maintenance & Investigation Report
          </h2>
          <p className="text-xs text-[#5F6B76]">
            Document ID: REP-2026-INV-0047 • Standard ISO 55000 Asset Audit Trail
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#17212B] border border-[#DDE3E8] text-xs font-mono transition-colors shadow-xs"
          >
            <Printer className="w-3.5 h-3.5 text-[#356B8C]" />
            <span>Print Report</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-semibold font-mono tracking-wide transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Generate PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Report Document Surface */}
      <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded p-8 space-y-6 print-page shadow-xs">
        {/* Document Letterhead */}
        <div className="border-b border-[#DDE3E8] pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-base tracking-wider text-[#17212B]">
                SKYLINK INTELLIGENCE
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EDF4F8] text-[#356B8C] border border-[#B8D3E5] font-bold uppercase">
                Official Maintenance Report
              </span>
            </div>
            <div className="text-xs font-mono text-[#89939D] mt-1">
              AEMME SKYLINE INFRASTRUCTURE OPERATIONS • GRID SECTOR SOUTH
            </div>
          </div>
          <div className="text-right font-mono text-xs text-[#5F6B76] space-y-0.5">
            <div>
              Report Ref: <strong className="text-[#17212B]">MR-INV-2026-0047</strong>
            </div>
            <div>Generated: 2026-08-28 11:50:00 UTC</div>
            <div>
              Status:{' '}
              <span className="text-[#3F7D5A] font-bold">
                {isResolved ? 'CLOSED / RESOLVED' : 'IN PROGRESS'}
              </span>
            </div>
          </div>
        </div>

        {/* Section 1: Incident & Asset Metadata */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#356B8C] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>1. Asset & Incident Specification</span>
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] font-mono text-xs">
            <div>
              <span className="text-[#89939D] text-[10px] uppercase block">Asset Name</span>
              <span className="text-[#17212B] font-bold">Tower 04 (TWR-04)</span>
            </div>
            <div>
              <span className="text-[#89939D] text-[10px] uppercase block">Target Component</span>
              <span className="text-[#17212B] font-bold">Bearing Assembly B17</span>
            </div>
            <div>
              <span className="text-[#89939D] text-[10px] uppercase block">Anomaly Detection</span>
              <span className="text-[#B7791F] font-bold">2026-08-28 10:21:43 UTC</span>
            </div>
            <div>
              <span className="text-[#89939D] text-[10px] uppercase block">Associated WO</span>
              <span className="text-[#356B8C] font-bold">WO-2026-0047</span>
            </div>
          </div>
        </div>

        {/* Section 2: Sensor Telemetry Audit */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#356B8C] flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            <span>2. Initial Anomaly Telemetry</span>
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] font-mono text-xs">
            <div>
              <span className="text-[#89939D] text-[10px] uppercase block">Vibration Velocity</span>
              <span className="text-[#B7791F] font-bold">7.80 mm/s (+17.8%)</span>
            </div>
            <div>
              <span className="text-[#89939D] text-[10px] uppercase block">Bearing Temperature</span>
              <span className="text-[#B7791F] font-bold">68.0°C (+16°C above base)</span>
            </div>
            <div>
              <span className="text-[#89939D] text-[10px] uppercase block">Health Index Prior</span>
              <span className="text-[#17212B] font-bold">68 / 100</span>
            </div>
            <div>
              <span className="text-[#89939D] text-[10px] uppercase block">Standard Protocol</span>
              <span className="text-[#356B8C] font-bold">MP-B17-04 §4.2</span>
            </div>
          </div>
        </div>

        {/* Section 3: AI Investigation Synthesis & Evidence */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#356B8C] flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            <span>3. QEVN Multi-Agent Investigation & Traceable Evidence</span>
          </h4>
          <div className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-2 text-xs">
            <p className="text-[#17212B] leading-relaxed">
              Monitoring Agent confirmed statistical baseline breach on channel VIB-T04-B17. Investigation Agent
              analyzed 4,200 operating hours and identified a 91% harmonic signature correlation to Report 2026-01-12.
              Predictive Maintenance Agent computed failure risk as <strong className="text-[#B7791F]">Elevated</strong> with
              a mandated 24–48h physical verification window.
            </p>
            <div className="pt-2 border-t border-[#DDE3E8] grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px] text-[#5F6B76]">
              <div>• Ref 1: MR-2026-0112 (94% match)</div>
              <div>• Ref 2: TLOG-T04-2026 (89% match)</div>
              <div>• Ref 3: MP-B17-04 §4.2 (91% match)</div>
            </div>
          </div>
        </div>

        {/* Section 4: Engineering Sign-off */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#356B8C] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>4. Authorizing Engineering Sign-off</span>
          </h4>
          <div className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] font-mono text-xs space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[#89939D] text-[10px] uppercase block">Authorized By</span>
                <span className="text-[#17212B] font-bold">
                  Alexandre Mercer (Chief Operations Engineer — ID #EO-884)
                </span>
              </div>
              <div className="text-right">
                <span className="text-[#89939D] text-[10px] uppercase block">Authorization Timestamp</span>
                <span className="text-[#5F6B76]">2026-08-28 10:24:12 UTC</span>
              </div>
            </div>
            <div className="p-2 rounded bg-[#FFFFFF] border border-[#DDE3E8] text-[11px] text-[#5F6B76]">
              &ldquo;Verified vibration telemetry correlation and MP-B17-04 procedure requirements. Work order authorized.&rdquo;
            </div>
          </div>
        </div>

        {/* Section 5: Technician Field Execution & Resolution */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#356B8C] flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5" />
            <span>5. Field Inspection Outcome & Corrective Action</span>
          </h4>
          <div className="p-4 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-3 font-mono text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pb-2 border-b border-[#DDE3E8]">
              <div>
                <span className="text-[#89939D] block uppercase text-[10px]">Lead Technician</span>
                <span className="text-[#17212B] font-bold">
                  {inspectionSubmission?.technicianName || 'Sarah Lin (Lead Specialist)'}
                </span>
              </div>
              <div>
                <span className="text-[#89939D] block uppercase text-[10px]">Execution Date</span>
                <span className="text-[#5F6B76]">2026-08-28 11:45:00 UTC</span>
              </div>
              <div>
                <span className="text-[#89939D] block uppercase text-[10px]">Checklist Status</span>
                <span className="text-[#3F7D5A] font-bold">4 / 4 Completed</span>
              </div>
              <div>
                <span className="text-[#89939D] block uppercase text-[10px]">Follow-up Window</span>
                <span className="text-[#17212B] font-bold">Q4 Turnaround (2026-11-15)</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[#89939D] uppercase text-[10px] block">Field Finding:</span>
              <p className="text-[#17212B] leading-relaxed">
                {inspectionSubmission?.findings ||
                  'Minor bearing wear observed on outer raceway. Alignment within acceptable tolerance (< 0.03 mm). Lubricant replenishment performed.'}
              </p>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#DDE3E8]">
              <span className="text-[#89939D] uppercase text-[10px] block">Action Taken:</span>
              <p className="text-[#17212B] leading-relaxed">
                {inspectionSubmission?.correctiveAction ||
                  'Schedule bearing replacement during next planned maintenance window (Q4 scheduled overhaul). Continuous vibration monitoring resumed.'}
              </p>
            </div>
          </div>
        </div>

        {/* Section 6: Current Monitoring & Resolution State */}
        <div className="p-3.5 rounded bg-[#EAF4EE] border border-[#C2E2CC] flex items-center justify-between font-mono text-xs">
          <div className="flex items-center gap-2 text-[#3F7D5A]">
            <CheckCircle2 className="w-4 h-4" />
            <span className="font-bold">CURRENT STATUS: ACTIVE MONITORING (NOMINAL BASELINE RESUMED)</span>
          </div>
          <span className="text-[#5F6B76] text-[11px]">Audit Hash: #9F8A2-E84C</span>
        </div>
      </div>
    </div>
  );
}
