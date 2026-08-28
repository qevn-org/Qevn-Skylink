'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Wrench,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleDot,
} from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { StatusBadge } from '@/components/common/StatusBadge';
import { cn } from '@/lib/utils';

export default function WorkOrderDetailPage() {
  const params = useParams();
  const workOrderId = (params?.id as string) || 'WO-2026-0047';
  const {
    workOrder,
    incident,
    incidentState,
    openDocDrawer,
  } = useSimulation();

  const isCompleted = incidentState === 'INSPECTION_COMPLETED' || incidentState === 'RESOLVED';
  const isInProgress = incidentState === 'INSPECTION_IN_PROGRESS';
  const isAssigned =
    incidentState === 'TECHNICIAN_ASSIGNED' || isInProgress || isCompleted;

  const timelineMilestones = [
    {
      id: 'm1',
      title: 'Incident Detected',
      time: '10:21:43 UTC',
      detail: 'Tower 04 vibration telemetry breached statistical baseline (+17.8%).',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'AI Multi-Agent Investigation',
      time: '10:21:58 UTC',
      detail: 'Investigation & Knowledge agents matched MP-B17-04 and estimated elevated risk.',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'Engineering Approval Granted',
      time: incident.engineerApprovedAt ? incident.engineerApprovedAt.split(' ')[1] + ' UTC' : '10:24:12 UTC',
      detail: `Approved by ${incident.engineerApprovedBy || 'Alexandre Mercer (Chief Engineer)'}.`,
      status: 'completed',
    },
    {
      id: 'm4',
      title: 'Work Order Generated',
      time: workOrder.createdAt ? workOrder.createdAt.split(' ')[1] + ' UTC' : '10:24:15 UTC',
      detail: 'Dispatched to Mechanical Maintenance queue as WO-2026-0047.',
      status: 'completed',
    },
    {
      id: 'm5',
      title: 'Technician Assignment',
      time: isAssigned ? '10:30:00 UTC' : 'Pending',
      detail: workOrder.assignedTechnician || 'Awaiting dispatch confirmation.',
      status: isAssigned ? 'completed' : 'active',
    },
    {
      id: 'm6',
      title: 'Physical Field Inspection',
      time: isInProgress || isCompleted ? '10:45:00 UTC' : 'Pending',
      detail: 'Executing 4-point verification checklist on Bearing Assembly B17.',
      status: isCompleted ? 'completed' : isInProgress ? 'active' : 'pending',
    },
    {
      id: 'm7',
      title: 'Completion & Sign-off',
      time: isCompleted ? '11:45:00 UTC' : 'Pending',
      detail: isCompleted
        ? 'Inspection verified. Scheduled Q4 overhaul window.'
        : 'Awaiting field checklist submission.',
      status: isCompleted ? 'completed' : 'pending',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Breadcrumb */}
      <div className="space-y-3 border-b border-[#DDE3E8] pb-4">
        <div className="flex items-center gap-2 text-xs font-mono text-[#5F6B76]">
          <Link
            href="/work-orders"
            className="hover:text-[#17212B] flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Work Orders</span>
          </Link>
          <span className="text-[#89939D]">/</span>
          <span className="text-[#17212B] font-bold">{workOrderId}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold tracking-tight text-[#17212B]">
                Work Order Command
              </h1>
              <span className="font-mono text-sm font-bold text-[#356B8C] px-2 py-0.5 rounded bg-[#EDF4F8] border border-[#B8D3E5]">
                {workOrderId}
              </span>
              <StatusBadge status={workOrder.status} size="sm" />
            </div>
            <div className="flex items-center gap-3 text-xs font-mono text-[#5F6B76] mt-1">
              <span className="text-[#17212B] font-semibold">{workOrder.assetName}</span>
              <span className="text-[#89939D]">•</span>
              <span>Component: <strong className="text-[#356B8C]">{workOrder.component}</strong></span>
              <span className="text-[#89939D]">•</span>
              <span>Dept: <strong className="text-[#17212B]">{workOrder.department}</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/technician"
              className="flex items-center gap-1.5 px-4 py-2 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-semibold font-mono tracking-wide transition-colors shadow-xs"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Open Technician Workbench</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Grid: 2 Columns (Left Specs + Right Lifecycle Timeline) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Work Order Specs (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Issue & Core Directives */}
          <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#17212B]">
                Work Order Specification
              </span>
              <span className="text-[10px] font-mono text-[#B7791F] font-semibold">PRIORITY: HIGH</span>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase text-[#89939D]">Issue Description</div>
              <p className="text-xs text-[#17212B] font-mono leading-relaxed bg-[#F8FAFC] p-2.5 rounded border border-[#DDE3E8]">
                {workOrder.issue}
              </p>
            </div>

            {/* Mandated Scope */}
            <div className="space-y-1.5 pt-2">
              <div className="text-[10px] font-mono uppercase text-[#89939D]">
                Inspection Scope (4 Verification Protocols)
              </div>
              <div className="space-y-1 font-mono text-xs text-[#5F6B76]">
                {workOrder.inspectionScope.map((scope, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded bg-[#F8FAFC] border border-[#DDE3E8] flex items-center gap-2"
                  >
                    <span className="text-[#356B8C] font-bold">0{idx + 1}.</span>
                    <span className="text-[#17212B]">{scope}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Target SLA & Procedure Reference */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 font-mono text-xs">
              <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-0.5">
                <span className="text-[10px] text-[#89939D] uppercase block">Completion Target</span>
                <span className="text-[#B7791F] font-bold">{workOrder.targetCompletion}</span>
              </div>
              <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-0.5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#89939D] uppercase block">Procedure Reference</span>
                  <span className="text-[#356B8C] font-bold">{workOrder.procedureCode}</span>
                </div>
                <button
                  onClick={() => openDocDrawer(workOrder.procedureCode)}
                  className="text-[10px] text-[#356B8C] hover:underline font-semibold"
                >
                  View SOP
                </button>
              </div>
            </div>
          </div>

          {/* Assigned Field Resources */}
          <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs p-4 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-2">
              <span className="font-bold uppercase tracking-wider text-[#17212B] text-xs">
                Field Deployment & Dispatch
              </span>
              <span className="text-[10px] text-[#89939D]">CMMS-SYNCED</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[#89939D] text-[10px] uppercase block">Assigned Specialist</span>
                <span className="text-[#17212B] font-semibold mt-0.5 block">
                  {workOrder.assignedTechnician || 'Sarah Lin (Lead Specialist - Badge #M409)'}
                </span>
              </div>
              <div>
                <span className="text-[#89939D] text-[10px] uppercase block">Department</span>
                <span className="text-[#17212B] font-semibold mt-0.5 block">
                  {workOrder.department}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Workflow Lifecycle Timeline (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#17212B]">
                Incident & Work Order Lifecycle
              </span>
              <span className="text-[10px] font-mono text-[#3F7D5A] font-semibold">STATE ENGINE</span>
            </div>

            {/* Vertical timeline steps */}
            <div className="relative pl-6 space-y-3.5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-[#DDE3E8]">
              {timelineMilestones.map((m) => {
                const isDone = m.status === 'completed';
                const isAct = m.status === 'active';

                return (
                  <div key={m.id} className="relative text-xs">
                    {/* Marker */}
                    <div
                      className={cn(
                        'absolute -left-6 top-0.5 w-4 h-4 rounded-full border flex items-center justify-center transition-colors bg-[#FFFFFF]',
                        isDone
                          ? 'border-[#3F7D5A] text-[#3F7D5A]'
                          : isAct
                          ? 'border-[#356B8C] text-[#356B8C] ring-2 ring-[#EDF4F8]'
                          : 'border-[#DDE3E8] text-[#89939D]'
                      )}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-2.5 h-2.5" />
                      ) : (
                        <CircleDot className="w-2.5 h-2.5" />
                      )}
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span
                          className={cn(
                            'font-bold',
                            isDone ? 'text-[#17212B]' : isAct ? 'text-[#356B8C]' : 'text-[#89939D]'
                          )}
                        >
                          {m.title}
                        </span>
                        <span className="text-[#89939D] text-[10px]">{m.time}</span>
                      </div>
                      <p className="text-[11px] text-[#5F6B76] leading-relaxed">
                        {m.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
