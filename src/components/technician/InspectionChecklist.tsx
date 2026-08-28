'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  BookOpen,
  Wrench,
  ArrowRight,
  Send,
  HelpCircle,
} from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { StatusBadge } from '@/components/common/StatusBadge';
import { cn } from '@/lib/utils';

export function InspectionChecklist() {
  const {
    workOrder,
    incidentState,
    checklist,
    inspectionSubmission,
    updateChecklistItem,
    submitInspection,
    openDocDrawer,
    assignTechnician,
  } = useSimulation();

  const [findingText, setFindingText] = useState(
    'Minor bearing wear observed on outer raceway (micro-spalling < 0.12mm). Shaft alignment within acceptable tolerance (0.03 mm radial offset vs 0.05 mm limit). Re-torqued dampers and flushed Mobilith SHC 220 grease.'
  );
  const [actionText, setActionText] = useState(
    'Schedule bearing replacement during next planned maintenance window (Q4 scheduled turnaround). Continue high-frequency vibration telemetry monitoring.'
  );
  const [followUpWindow, setFollowUpWindow] = useState('2026-11-15 (Q4 Turnaround)');

  const isCompleted = incidentState === 'INSPECTION_COMPLETED' || incidentState === 'RESOLVED';
  const isTechnicianAssigned =
    incidentState === 'TECHNICIAN_ASSIGNED' ||
    incidentState === 'INSPECTION_IN_PROGRESS' ||
    isCompleted;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInspection(findingText, actionText, followUpWindow);
  };

  return (
    <div className="space-y-6">
      {/* Context Panels: Why & What to inspect */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Why am I inspecting? */}
        <div className="p-4 rounded bg-[#FFFFFF] border border-[#DDE3E8] space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-[#356B8C]">
            <HelpCircle className="w-4 h-4" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#17212B]">
              Why this inspection is required
            </h4>
          </div>
          <p className="text-xs text-[#5F6B76] leading-relaxed">
            Abnormal vibration velocity (<strong className="text-[#B7791F]">7.80 mm/s</strong>) has deviated{' '}
            <strong className="text-[#B7791F]">+17.8%</strong> from the historical operating baseline over the
            previous 36 hours. Bearing housing temperature has concurrently risen to <strong className="text-[#17212B]">68°C</strong>.
          </p>
        </div>

        {/* What should I inspect? */}
        <div className="p-4 rounded bg-[#FFFFFF] border border-[#DDE3E8] space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-[#356B8C]">
            <Wrench className="w-4 h-4" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#17212B]">
              What to inspect
            </h4>
          </div>
          <ol className="text-xs text-[#5F6B76] space-y-1 font-mono list-decimal list-inside">
            <li>Bearing raceway condition & acoustic spalling check</li>
            <li>Radial & axial alignment runout (&lt; 0.05 mm)</li>
            <li>Mounting bolt torque specification (280 Nm)</li>
            <li>Lubrication viscosity & thermal particulate audit</li>
          </ol>
        </div>
      </div>

      {/* Engineering Procedure Reference Banner */}
      <div className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs shadow-xs">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-4 h-4 text-[#356B8C]" />
          <div>
            <span className="font-mono text-[#89939D] text-[10px] uppercase block">
              Governing Engineering Procedure
            </span>
            <span className="font-mono font-bold text-[#17212B]">
              MP-B17-04 — Class B17 Bearing Inspection Protocol §4.2
            </span>
          </div>
        </div>
        <button
          onClick={() => openDocDrawer('MP-B17-04')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#FFFFFF] hover:bg-[#F1F5F8] text-[#356B8C] hover:text-[#2C5B77] border border-[#DDE3E8] text-xs font-mono font-semibold transition-colors shadow-xs"
        >
          <span>Open Procedure Manual</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Interactive Step-by-Step Checklist */}
      <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs overflow-hidden">
        <div className="p-4 border-b border-[#DDE3E8] flex items-center justify-between bg-[#F8FAFC]">
          <div>
            <h3 className="text-sm font-semibold text-[#17212B]">
              Field Verification Checklist
            </h3>
            <p className="text-xs text-[#5F6B76] mt-0.5">
              Execute each item in accordance with SOP-MECH-07 safety rules.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!isTechnicianAssigned && (
              <button
                onClick={() => assignTechnician()}
                className="px-3 py-1 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-mono font-medium shadow-xs"
              >
                Assign Myself as Lead Tech
              </button>
            )}
            <span className="text-[10px] font-mono text-[#89939D]">
              4 CHECKS MANDATED
            </span>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {checklist.map((item, idx) => {
            const isPass = item.status === 'pass';
            const isAttn = item.status === 'attention_required';

            return (
              <div
                key={item.id}
                className={cn(
                  'p-3.5 rounded border transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3',
                  isPass
                    ? 'bg-[#EAF4EE]/40 border-[#C2E2CC]'
                    : isAttn
                    ? 'bg-[#FDF6EA]/50 border-[#F3DCB1]'
                    : 'bg-[#FFFFFF] border-[#DDE3E8]'
                )}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[#89939D] font-bold">
                      0{idx + 1}.
                    </span>
                    <span className="font-mono text-xs font-bold text-[#17212B]">
                      {item.label}
                    </span>
                    {isPass && (
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#EAF4EE] text-[#3F7D5A] border border-[#C2E2CC] font-semibold">
                        PASS
                      </span>
                    )}
                    {isAttn && (
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#FDF6EA] text-[#B7791F] border border-[#F3DCB1] font-semibold">
                        ATTENTION REQUIRED
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#5F6B76]">{item.description}</p>
                </div>

                {/* Status Toggle Buttons */}
                {!isCompleted ? (
                  <div className="flex items-center gap-1.5 shrink-0 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => updateChecklistItem(item.id, 'pass')}
                      className={cn(
                        'px-2.5 py-1 rounded border transition-colors',
                        isPass
                          ? 'bg-[#3F7D5A] text-white border-[#3F7D5A] font-bold'
                          : 'bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#5F6B76] border-[#DDE3E8]'
                      )}
                    >
                      Pass
                    </button>
                    <button
                      type="button"
                      onClick={() => updateChecklistItem(item.id, 'attention_required')}
                      className={cn(
                        'px-2.5 py-1 rounded border transition-colors',
                        isAttn
                          ? 'bg-[#B7791F] text-white border-[#B7791F] font-bold'
                          : 'bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#5F6B76] border-[#DDE3E8]'
                      )}
                    >
                      Attention Required
                    </button>
                  </div>
                ) : (
                  <div className="font-mono text-xs font-semibold">
                    {isPass && <span className="text-[#3F7D5A]">Verified Pass</span>}
                    {isAttn && <span className="text-[#B7791F]">Flagged for Q4 Overhaul</span>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Finding & Corrective Action Submission Form */}
      <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs overflow-hidden">
        <div className="p-4 border-b border-[#DDE3E8] bg-[#F8FAFC] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[#17212B]">
              Field Findings & Corrective Action Log
            </h3>
            <p className="text-xs text-[#5F6B76] mt-0.5">
              Document physical observations and determine follow-up scheduling.
            </p>
          </div>
          <StatusBadge status={incidentState} size="sm" />
        </div>

        {isCompleted && inspectionSubmission ? (
          <div className="p-5 space-y-4">
            <div className="p-4 rounded bg-[#EAF4EE] border border-[#C2E2CC] space-y-2">
              <div className="flex items-center gap-2 text-[#3F7D5A] font-mono text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>INSPECTION SUBMITTED & VERIFIED</span>
              </div>
              <p className="text-xs text-[#17212B]">
                Work order WO-2026-0047 closed. Incident INV-2026-0047 transitioned to{' '}
                <strong className="text-[#3F7D5A]">Resolved / Active Telemetry Monitoring</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-1">
                <div className="text-[10px] text-[#89939D] uppercase">Technician Finding</div>
                <div className="text-[#17212B] leading-relaxed">
                  {inspectionSubmission.findings}
                </div>
              </div>
              <div className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-1">
                <div className="text-[10px] text-[#89939D] uppercase">Corrective Action Taken</div>
                <div className="text-[#17212B] leading-relaxed">
                  {inspectionSubmission.correctiveAction}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded bg-[#F8FAFC] border border-[#DDE3E8] font-mono text-[11px]">
              <div>
                <span className="text-[#89939D]">Logged by: </span>
                <span className="text-[#17212B] font-semibold">{inspectionSubmission.technicianName}</span>
              </div>
              <div>
                <span className="text-[#89939D]">Completed: </span>
                <span className="text-[#5F6B76]">{inspectionSubmission.completedAt}</span>
              </div>
              <Link
                href="/reports"
                className="text-[#356B8C] hover:text-[#2C5B77] flex items-center gap-1 font-semibold"
              >
                <span>View Full Report</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {/* Finding */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-semibold text-[#17212B] flex items-center justify-between">
                <span>Field Finding Summary</span>
                <span className="text-[10px] text-[#89939D] font-normal">Physical examination data</span>
              </label>
              <textarea
                value={findingText}
                onChange={(e) => setFindingText(e.target.value)}
                rows={2}
                className="w-full bg-[#FFFFFF] border border-[#DDE3E8] focus:border-[#356B8C] rounded p-2.5 text-xs text-[#17212B] font-mono leading-relaxed"
                required
              />
            </div>

            {/* Corrective Action */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-semibold text-[#17212B] flex items-center justify-between">
                <span>Corrective Action Taken / Scheduled</span>
                <span className="text-[10px] text-[#89939D] font-normal">CMMS maintenance disposition</span>
              </label>
              <textarea
                value={actionText}
                onChange={(e) => setActionText(e.target.value)}
                rows={2}
                className="w-full bg-[#FFFFFF] border border-[#DDE3E8] focus:border-[#356B8C] rounded p-2.5 text-xs text-[#17212B] font-mono leading-relaxed"
                required
              />
            </div>

            {/* Follow-up target */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono uppercase text-[#89939D] block">
                  Assigned Lead Technician
                </label>
                <input
                  type="text"
                  readOnly
                  value={workOrder.assignedTechnician || 'Sarah Lin (Lead Mechanical Specialist)'}
                  className="w-full mt-1 bg-[#F8FAFC] border border-[#DDE3E8] rounded px-3 py-1.5 text-xs text-[#17212B] font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase text-[#89939D] block">
                  Scheduled Turnaround Window
                </label>
                <input
                  type="text"
                  value={followUpWindow}
                  onChange={(e) => setFollowUpWindow(e.target.value)}
                  className="w-full mt-1 bg-[#FFFFFF] border border-[#DDE3E8] focus:border-[#356B8C] rounded px-3 py-1.5 text-xs text-[#17212B] font-mono"
                />
              </div>
            </div>

            {/* Submission Action Bar */}
            <div className="pt-3 border-t border-[#DDE3E8] flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#89939D]">
                Submission closes WO-2026-0047 and returns Tower 04 to monitored status.
              </span>
              <button
                type="submit"
                className="px-5 py-2.5 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-semibold font-mono tracking-wide flex items-center gap-2 shadow-xs transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Inspection & Resolve Incident</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
