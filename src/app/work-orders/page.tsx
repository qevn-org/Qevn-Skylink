'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { StatusBadge } from '@/components/common/StatusBadge';

export default function WorkOrdersPage() {
  const { workOrder } = useSimulation();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#17212B]">
              Maintenance Work Orders
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EDF4F8] text-[#356B8C] border border-[#B8D3E5] font-semibold">
              CMMS DISPATCH
            </span>
          </div>
          <p className="text-xs text-[#5F6B76] mt-1">
            Authorized maintenance directives, technician field assignments, and procedure tracking.
          </p>
        </div>
      </div>

      {/* Work Orders List */}
      <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs overflow-hidden">
        <div className="p-4 border-b border-[#DDE3E8] flex items-center justify-between bg-[#F8FAFC]">
          <h3 className="text-sm font-semibold text-[#17212B]">Active & Queued Orders</h3>
          <span className="text-[10px] font-mono text-[#89939D]">1 DISPATCH QUEUED</span>
        </div>

        <div className="divide-y divide-[#DDE3E8]">
          {/* WO-2026-0047 */}
          <div className="p-5 hover:bg-[#F8FAFC] transition-colors flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-[#356B8C]">
                  {workOrder.id}
                </span>
                <span className="text-[#DDE3E8]">•</span>
                <span className="text-xs font-semibold text-[#17212B]">
                  {workOrder.assetName} — {workOrder.component}
                </span>
                <StatusBadge status={workOrder.status} size="sm" />
              </div>

              <p className="text-xs text-[#5F6B76] max-w-2xl leading-relaxed">
                {workOrder.issue}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#89939D]">
                <span>Dept: <strong className="text-[#17212B]">{workOrder.department}</strong></span>
                <span>Target: <strong className="text-[#B7791F]">{workOrder.targetCompletion}</strong></span>
                <span>Procedure: <strong className="text-[#356B8C]">{workOrder.procedureCode}</strong></span>
                <span>Assigned: <strong className="text-[#17212B]">{workOrder.assignedTechnician || 'Unassigned'}</strong></span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href={`/work-orders/${workOrder.id}`}
                className="flex items-center gap-1.5 px-4 py-2 rounded bg-[#356B8C] hover:bg-[#2C5B77] text-[#FFFFFF] text-xs font-semibold font-mono tracking-wide transition-colors shadow-xs"
              >
                <span>Open Work Order</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
