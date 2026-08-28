'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  X,
  CheckCircle2,
  FileCheck2,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';

export function HumanApprovalModal() {
  const router = useRouter();
  const {
    incident,
    incidentState,
    isEngineeringModalOpen,
    setIsEngineeringModalOpen,
    approveRecommendation,
    requestFurtherInvestigation,
  } = useSimulation();

  const [commentText, setCommentText] = useState(
    incident.engineerComment ||
      'Verified vibration telemetry correlation and MP-B17-04 procedure requirements. Work order authorized for Mechanical Maintenance.'
  );
  const [isApprovedSuccess, setIsApprovedSuccess] = useState(
    incidentState === 'APPROVED' ||
      incidentState === 'WORK_ORDER_CREATED' ||
      incidentState === 'TECHNICIAN_ASSIGNED' ||
      incidentState === 'INSPECTION_IN_PROGRESS' ||
      incidentState === 'INSPECTION_COMPLETED' ||
      incidentState === 'RESOLVED'
  );

  if (!isEngineeringModalOpen) return null;

  const handleApprove = () => {
    approveRecommendation(commentText);
    setIsApprovedSuccess(true);
  };

  const handleNavigateToWO = () => {
    setIsEngineeringModalOpen(false);
    router.push('/work-orders/WO-2026-0047');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-xs">
        {/* Modal Header */}
        <div className="p-4 border-b border-[#DDE3E8] flex items-center justify-between bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-[#EDF4F8] border border-[#B8D3E5] flex items-center justify-center text-[#356B8C]">
              <FileCheck2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#89939D]">
                Human-in-the-Loop Verification
              </div>
              <h2 className="text-sm font-semibold text-[#17212B]">
                Engineering Review & Work Order Authorization
              </h2>
            </div>
          </div>
          <button
            onClick={() => setIsEngineeringModalOpen(false)}
            className="p-1 rounded hover:bg-[#EDF4F8] text-[#5F6B76] hover:text-[#17212B] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Success State if already approved */}
          {isApprovedSuccess ? (
            <div className="p-5 rounded bg-[#EAF4EE] border border-[#C2E2CC] space-y-3">
              <div className="flex items-center gap-2.5 text-[#3F7D5A]">
                <CheckCircle2 className="w-5 h-5" />
                <h4 className="text-sm font-bold font-mono">
                  MAINTENANCE WORKFLOW INITIATED
                </h4>
              </div>
              <p className="text-xs text-[#17212B] leading-relaxed">
                Work Order <strong className="font-mono text-[#356B8C]">WO-2026-0047</strong> has been
                generated and queued in Mechanical Maintenance. Incident state transitioned from{' '}
                <span className="font-mono text-[#B7791F]">Awaiting Approval</span> →{' '}
                <span className="font-mono text-[#3F7D5A]">Work Order Created</span>.
              </p>

              <div className="p-3 rounded bg-[#FFFFFF] border border-[#DDE3E8] font-mono text-[11px] space-y-1">
                <div className="text-[#89939D]">Authorizing Engineer:</div>
                <div className="text-[#17212B] font-semibold">
                  Alexandre Mercer (Chief Operations Engineer — ID #EO-884)
                </div>
                <div className="text-[#89939D] pt-1">Timestamp:</div>
                <div className="text-[#5F6B76]">2026-08-28 10:24:12 UTC</div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  onClick={() => setIsEngineeringModalOpen(false)}
                  className="px-3 py-1.5 rounded bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#5F6B76] border border-[#DDE3E8]"
                >
                  Stay on Incident
                </button>
                <button
                  onClick={handleNavigateToWO}
                  className="px-4 py-1.5 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] font-semibold flex items-center gap-1.5 shadow-xs"
                >
                  <span>Open Work Order WO-2026-0047</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Incident summary strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono p-3 rounded bg-[#F8FAFC] border border-[#DDE3E8] text-[11px]">
                <div>
                  <div className="text-[#89939D] uppercase text-[10px]">Asset</div>
                  <div className="text-[#17212B] font-bold mt-0.5">{incident.assetName}</div>
                </div>
                <div>
                  <div className="text-[#89939D] uppercase text-[10px]">Component</div>
                  <div className="text-[#17212B] font-bold mt-0.5">{incident.component}</div>
                </div>
                <div>
                  <div className="text-[#89939D] uppercase text-[10px]">Vibration</div>
                  <div className="text-[#B7791F] font-bold mt-0.5">7.8 mm/s (+17.8%)</div>
                </div>
                <div>
                  <div className="text-[#89939D] uppercase text-[10px]">Procedure</div>
                  <div className="text-[#356B8C] font-bold mt-0.5">MP-B17-04 §4.2</div>
                </div>
              </div>

              {/* RAG Evidence Checklist */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#89939D]">
                  Corroborating Evidence Summary
                </div>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] flex items-center justify-between">
                    <span className="text-[#17212B]">1. Telemetry Deviation: +17.8% velocity over 36h</span>
                    <span className="text-[#3F7D5A] font-semibold">Confirmed</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] flex items-center justify-between">
                    <span className="text-[#17212B]">2. Thermal Signature: Concurrent +16°C rise (68°C)</span>
                    <span className="text-[#3F7D5A] font-semibold">Confirmed</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] flex items-center justify-between">
                    <span className="text-[#17212B]">3. Historical Precedent: Match Q1 outer raceway wear</span>
                    <span className="text-[#356B8C] font-semibold">91% Vector Match</span>
                  </div>
                </div>
              </div>

              {/* Engineer Comment Box */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-[#89939D] flex items-center gap-1.5">
                  <MessageSquare className="w-3 h-3 text-[#356B8C]" />
                  <span>Engineer Authorizing Comments / Directives</span>
                </label>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  rows={3}
                  className="w-full bg-[#FFFFFF] border border-[#DDE3E8] focus:border-[#356B8C] rounded p-2.5 text-xs text-[#17212B] font-mono leading-relaxed resize-none shadow-xs"
                />
              </div>

              {/* Disclaimer */}
              <div className="text-[10px] font-mono text-[#5F6B76] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3F7D5A]" />
                <span>
                  Approval will lock incident telemetry parameters and dispatch work order to field queue.
                </span>
              </div>
            </>
          )}
        </div>

        {/* Modal Action Footer */}
        {!isApprovedSuccess && (
          <div className="p-4 border-t border-[#DDE3E8] bg-[#F8FAFC] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={requestFurtherInvestigation}
                className="px-3 py-1.5 rounded bg-[#FFFFFF] hover:bg-[#F1F5F8] text-[#5F6B76] hover:text-[#17212B] border border-[#DDE3E8] text-xs font-mono transition-colors"
              >
                Request Further Investigation
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEngineeringModalOpen(false)}
                className="px-3 py-1.5 rounded hover:bg-[#EDF4F8] text-[#5F6B76] text-xs font-mono"
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                className="px-4 py-2 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-semibold font-mono tracking-wide flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve Maintenance & Create Work Order</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
