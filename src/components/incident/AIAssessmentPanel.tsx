'use client';

import React from 'react';
import {
  Clock,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { cn } from '@/lib/utils';

export function AIAssessmentPanel() {
  const { incident, incidentState, setIsEngineeringModalOpen } = useSimulation();

  const isApproved =
    incidentState === 'APPROVED' ||
    incidentState === 'WORK_ORDER_CREATED' ||
    incidentState === 'TECHNICIAN_ASSIGNED' ||
    incidentState === 'INSPECTION_IN_PROGRESS' ||
    incidentState === 'INSPECTION_COMPLETED' ||
    incidentState === 'RESOLVED';

  return (
    <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs overflow-hidden space-y-4">
      {/* Top Banner */}
      <div className="p-4 border-b border-[#DDE3E8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-[#F8FAFC]">
        <div>
          <h3 className="text-sm font-semibold text-[#17212B]">
            AI Infrastructure Assessment & Risk Synthesis
          </h3>
          <p className="text-xs text-[#5F6B76] mt-0.5">
            Synthesized across 4,200 operating hours and 5 historical overhaul records
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FDF6EA] text-[#B7791F] border border-[#F3DCB1] font-bold uppercase">
            PRIORITY: HIGH
          </span>
        </div>
      </div>

      <div className="p-5 space-y-6">
        {/* Core Metrics Quad */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
          {/* Health */}
          <div className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8]">
            <div className="text-[10px] text-[#89939D] uppercase font-semibold">Asset Health</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-[#B7791F]">{incident.healthScore}</span>
              <span className="text-xs text-[#89939D]">/ 100</span>
            </div>
            <div className="w-full bg-[#EAEFF3] h-1.5 rounded-full mt-2 overflow-hidden border border-[#DDE3E8]">
              <div
                className="bg-[#B7791F] h-full rounded-full"
                style={{ width: `${incident.healthScore}%` }}
              />
            </div>
          </div>

          {/* Failure Risk */}
          <div className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8]">
            <div className="text-[10px] text-[#89939D] uppercase font-semibold">Failure Risk</div>
            <div className="mt-1 text-base font-bold text-[#B7791F] uppercase">
              {incident.failureRisk}
            </div>
            <div className="text-[10px] text-[#5F6B76] mt-1">
              MTTF: 5–8 days if unmitigated
            </div>
          </div>

          {/* Deterioration Rate */}
          <div className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8]">
            <div className="text-[10px] text-[#89939D] uppercase font-semibold">Deterioration</div>
            <div className="mt-1 text-base font-bold text-[#17212B] uppercase">
              {incident.deterioration}
            </div>
            <div className="text-[10px] text-[#5F6B76] mt-1">
              +0.3 mm/s / week drift
            </div>
          </div>

          {/* Inspection Window */}
          <div className="p-3.5 rounded bg-[#EDF4F8] border border-[#B8D3E5]">
            <div className="text-[10px] text-[#356B8C] uppercase font-semibold">
              Recommended Window
            </div>
            <div className="mt-1 text-xs font-bold text-[#17212B]">
              {incident.recommendedInspectionWindow}
            </div>
            <div className="text-[10px] text-[#3F7D5A] mt-1 flex items-center gap-1 font-medium">
              <Clock className="w-3 h-3" />
              SLA Compliant
            </div>
          </div>
        </div>

        {/* Probable Causes Distribution */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-[#17212B] uppercase tracking-wider text-[11px]">
              Simulated Probable Causes (Model Distribution)
            </span>
            <span className="text-[10px] text-[#89939D]">Bayesian Ensemble v3.2</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {incident.probableCauses.map((pc) => (
              <div key={pc.cause} className="p-2.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#17212B]">{pc.cause}</span>
                  <span className="font-bold text-[#356B8C]">
                    {pc.probability}%
                  </span>
                </div>
                <div className="w-full bg-[#EAEFF3] h-1.5 rounded-full overflow-hidden border border-[#DDE3E8]">
                  <div
                    className="h-full rounded-full bg-[#356B8C] transition-all"
                    style={{ width: `${pc.probability}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Mandatory Disclaimer Box */}
          <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] text-[10px] font-mono text-[#89939D] uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-[#B7791F] shrink-0" />
            <span>
              SIMULATION / MODEL ESTIMATE — NOT VALIDATED ENGINEERING PROBABILITY. HUMAN REVIEW MANDATORY.
            </span>
          </div>
        </div>

        {/* Recommended Action & Human In The Loop CTA */}
        <div className="p-4 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#356B8C]" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#17212B]">
                Recommended Engineering Action
              </h4>
            </div>
            <span className="text-[10px] font-mono text-[#356B8C] font-semibold">
              Standard Procedure MP-B17-04
            </span>
          </div>

          <p className="text-xs text-[#17212B] font-medium leading-relaxed">
            Dispatch physical inspection of <strong className="text-[#B7791F]">Bearing Assembly B17</strong> on Tower 04 within <strong className="text-[#17212B]">24–48 hours</strong>.
          </p>

          <div className="space-y-1 text-xs text-[#5F6B76]">
            <div className="text-[10px] font-mono uppercase text-[#89939D]">Mandated Inspection Scope:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 font-mono text-[11px]">
              {incident.inspectionScope.map((scope, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-[#5F6B76]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#356B8C]" />
                  <span>{scope}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Approval Action Bar */}
          <div className="pt-3 border-t border-[#DDE3E8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="text-[11px] font-mono">
              {isApproved ? (
                <span className="text-[#3F7D5A] flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Engineering Approval Granted • Work Order Active
                </span>
              ) : (
                <span className="text-[#B7791F] flex items-center gap-1.5 font-medium">
                  <UserCheck className="w-4 h-4" />
                  Engineering approval required before work order dispatch
                </span>
              )}
            </div>

            <button
              onClick={() => setIsEngineeringModalOpen(true)}
              className={cn(
                'px-4 py-2 rounded text-xs font-semibold tracking-wide flex items-center justify-center gap-2 transition-colors shadow-xs',
                isApproved
                  ? 'bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#17212B] border border-[#DDE3E8]'
                  : 'bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF]'
              )}
            >
              <span>{isApproved ? 'View Approval Details' : 'Review Recommendation'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
