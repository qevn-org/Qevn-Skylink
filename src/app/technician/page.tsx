'use client';

import React from 'react';
import { useSimulation } from '@/lib/simulationStore';
import { StatusBadge } from '@/components/common/StatusBadge';
import { InspectionChecklist } from '@/components/technician/InspectionChecklist';

export default function TechnicianPage() {
  const { workOrder } = useSimulation();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#DDE3E8] pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-[#17212B]">
              Technician Field Workbench
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EDF4F8] text-[#356B8C] border border-[#B8D3E5] font-semibold">
              FIELD WORKSPACE
            </span>
            <StatusBadge status={workOrder.status} size="sm" />
          </div>
          <p className="text-xs text-[#5F6B76] mt-1 font-mono">
            Assigned Work Order: <strong className="text-[#356B8C]">{workOrder.id}</strong> • Asset:{' '}
            <strong className="text-[#17212B]">{workOrder.assetName}</strong> ({workOrder.component})
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right font-mono text-xs text-[#5F6B76]">
            <span className="text-[#89939D]">Technician: </span>
            <span className="text-[#17212B] font-semibold">
              {workOrder.assignedTechnician || 'Sarah Lin (Lead Specialist)'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Interactive Technician Checklist & Log Form */}
      <InspectionChecklist />
    </div>
  );
}
