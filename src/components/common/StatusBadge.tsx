'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { IncidentState, AssetStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: IncidentState | AssetStatus | string;
  size?: 'sm' | 'md';
  showDot?: boolean;
  className?: string;
}

export function StatusBadge({ status, size = 'md', showDot = true, className }: StatusBadgeProps) {
  let label = status;
  let bgClass = 'bg-[#F8FAFC] text-[#5F6B76] border-[#DDE3E8]';
  let dotClass = 'bg-[#89939D]';

  switch (status) {
    case 'Operational':
    case 'RESOLVED':
    case 'INSPECTION_COMPLETED':
    case 'pass':
    case 'completed':
      label =
        status === 'pass'
          ? 'Pass'
          : status === 'RESOLVED'
          ? 'Resolved / Monitoring'
          : status === 'INSPECTION_COMPLETED'
          ? 'Inspection Completed'
          : status;
      bgClass = 'bg-[#EAF4EE] text-[#3F7D5A] border-[#C2E2CC]';
      dotClass = 'bg-[#3F7D5A]';
      break;

    case 'Warning':
    case 'ANOMALY_DETECTED':
    case 'INVESTIGATION_RUNNING':
    case 'ASSESSMENT_READY':
    case 'AWAITING_ENGINEER_APPROVAL':
    case 'attention_required':
    case 'active':
      label =
        status === 'AWAITING_ENGINEER_APPROVAL'
          ? 'Awaiting Engineer Approval'
          : status === 'ANOMALY_DETECTED'
          ? 'Anomaly Detected'
          : status === 'INVESTIGATION_RUNNING'
          ? 'AI Investigation Active'
          : status === 'ASSESSMENT_READY'
          ? 'Assessment Ready'
          : status === 'attention_required'
          ? 'Attention Required'
          : status;
      bgClass = 'bg-[#FDF6EA] text-[#B7791F] border-[#F3DCB1]';
      dotClass = 'bg-[#B7791F]';
      break;

    case 'Critical':
      label = 'Critical Failure Risk';
      bgClass = 'bg-[#FDF0F0] text-[#B84A4A] border-[#F5CCCC]';
      dotClass = 'bg-[#B84A4A]';
      break;

    case 'WORK_ORDER_CREATED':
    case 'Awaiting Technician Assignment':
      label = 'WO Created / Awaiting Tech';
      bgClass = 'bg-[#EDF4F8] text-[#356B8C] border-[#D1E3EF]';
      dotClass = 'bg-[#356B8C]';
      break;

    case 'APPROVED':
      label = 'Approved by Engineering';
      bgClass = 'bg-[#EDF4F8] text-[#356B8C] border-[#D1E3EF]';
      dotClass = 'bg-[#356B8C]';
      break;

    case 'TECHNICIAN_ASSIGNED':
    case 'Technician Assigned':
      label = 'Technician Assigned';
      bgClass = 'bg-[#EDF4F8] text-[#356B8C] border-[#D1E3EF]';
      dotClass = 'bg-[#356B8C]';
      break;

    case 'INSPECTION_IN_PROGRESS':
    case 'Inspection In Progress':
      label = 'Inspection In Progress';
      bgClass = 'bg-[#FDF6EA] text-[#B7791F] border-[#F3DCB1]';
      dotClass = 'bg-[#B7791F]';
      break;

    case 'High':
    case 'Elevated':
      label = status;
      bgClass = 'bg-[#FDF6EA] text-[#B7791F] border-[#F3DCB1]';
      dotClass = 'bg-[#B7791F]';
      break;

    case 'pending':
    case 'not_started':
      label = status === 'not_started' ? 'Not Started' : 'Pending';
      bgClass = 'bg-[#F8FAFC] text-[#89939D] border-[#DDE3E8]';
      dotClass = 'bg-[#89939D]';
      break;

    default:
      label = status;
      break;
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-mono border rounded font-medium uppercase tracking-wider',
        size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2 py-0.5',
        bgClass,
        className
      )}
    >
      {showDot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotClass)} />}
      <span className="truncate">{label}</span>
    </span>
  );
}
