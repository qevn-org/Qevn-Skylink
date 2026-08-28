'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  AlertTriangle,
  Layers,
  Wrench,
  UserCheck,
  BookOpen,
  FileText,
  Radio,
  Cpu,
  Database,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSimulation } from '@/lib/simulationStore';

export function Sidebar() {
  const pathname = usePathname();
  const { incidentState } = useSimulation();

  const isIncidentActive =
    incidentState !== 'NORMAL' && incidentState !== 'RESOLVED';
  const isWorkOrderActive =
    incidentState === 'WORK_ORDER_CREATED' ||
    incidentState === 'TECHNICIAN_ASSIGNED' ||
    incidentState === 'INSPECTION_IN_PROGRESS';

  const navItems = [
    {
      name: 'Operations',
      href: '/operations',
      icon: Activity,
      badge: null,
    },
    {
      name: 'Incidents',
      href: '/incidents',
      icon: AlertTriangle,
      badge: isIncidentActive ? '1 Active' : null,
      badgeType: 'warning',
    },
    {
      name: 'Assets',
      href: '/assets',
      icon: Layers,
      badge: null,
    },
    {
      name: 'Work Orders',
      href: '/work-orders',
      icon: Wrench,
      badge: isWorkOrderActive ? 'WO-0047' : null,
      badgeType: 'info',
    },
    {
      name: 'Technician',
      href: '/technician',
      icon: UserCheck,
      badge: isWorkOrderActive ? 'Assigned' : null,
      badgeType: 'active',
    },
    {
      name: 'Knowledge',
      href: '/knowledge',
      icon: BookOpen,
      badge: '5 Manuals',
    },
    {
      name: 'Reports',
      href: '/reports',
      icon: FileText,
      badge: null,
    },
  ];

  return (
    <aside className="w-60 shrink-0 h-screen sticky top-0 bg-[#FFFFFF] border-r border-[#DDE3E8] flex flex-col justify-between select-none z-30">
      {/* Brand Header */}
      <div className="p-4 border-b border-[#DDE3E8]">
        <Link href="/operations" className="block group">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-[#EDF4F8] border border-[#B8D3E5] flex items-center justify-center text-[#356B8C]">
              <Radio className="w-4 h-4 text-[#356B8C]" />
            </div>
            <div>
              <div className="flex items-baseline gap-1.5 leading-none">
                <span className="font-bold tracking-wider text-sm text-[#17212B]">SKYLINK</span>
                <span className="text-[11px] font-semibold tracking-widest text-[#356B8C]">INTELLIGENCE</span>
              </div>
              <p className="text-[10px] uppercase font-mono tracking-wider text-[#89939D] mt-1">
                Infrastructure Operations
              </p>
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation List */}
      <div className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#89939D]">
          Platform Navigation
        </div>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== '/operations' && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center justify-between px-3 py-2 rounded text-xs font-medium transition-colors border',
                isActive
                  ? 'bg-[#EDF4F8] text-[#356B8C] border-[#B8D3E5] font-semibold'
                  : 'text-[#5F6B76] hover:text-[#17212B] hover:bg-[#F8FAFC] border-transparent'
              )}
            >
              <div className="flex items-center gap-2.5">
                <Icon
                  className={cn(
                    'w-4 h-4',
                    isActive ? 'text-[#356B8C]' : 'text-[#89939D]'
                  )}
                />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span
                  className={cn(
                    'text-[10px] font-mono px-1.5 py-0.5 rounded border',
                    item.badgeType === 'warning'
                      ? 'bg-[#FDF6EA] text-[#B7791F] border-[#F3DCB1]'
                      : item.badgeType === 'info'
                      ? 'bg-[#EDF4F8] text-[#356B8C] border-[#D1E3EF]'
                      : item.badgeType === 'active'
                      ? 'bg-[#EAF4EE] text-[#3F7D5A] border-[#C2E2CC]'
                      : 'bg-[#F8FAFC] text-[#89939D] border-[#DDE3E8]'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* System Status Panel at Bottom */}
      <div className="p-3.5 border-t border-[#DDE3E8] bg-[#F8FAFC] space-y-2">
        <div className="text-[10px] font-mono uppercase tracking-wider text-[#89939D] flex items-center justify-between">
          <span>System Status</span>
          <span className="text-[#3F7D5A] flex items-center gap-1 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3F7D5A]" />
            OPERATIONAL
          </span>
        </div>
        <div className="space-y-1 text-[11px] font-mono text-[#5F6B76]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Radio className="w-3 h-3 text-[#3F7D5A]" />
              Skylink Telemetry
            </span>
            <span className="text-[#3F7D5A] font-medium">Connected</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-[#356B8C]" />
              QEVN Orchestrator
            </span>
            <span className="text-[#356B8C] font-medium">Online</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Database className="w-3 h-3 text-[#5F6B76]" />
              Knowledge Base (RAG)
            </span>
            <span className="text-[#5F6B76]">Ready</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
