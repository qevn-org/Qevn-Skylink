'use client';

import React from 'react';
import Link from 'next/link';
import {
  Activity,
  Thermometer,
  Gauge,
  Compass,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { StatusBadge } from '@/components/common/StatusBadge';
import { cn } from '@/lib/utils';

export default function AssetsPage() {
  const { assets } = useSimulation();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#17212B]">
              Infrastructure Asset Registry
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EDF4F8] text-[#356B8C] border border-[#B8D3E5] font-semibold">
              5 MONITORED UNITS
            </span>
          </div>
          <p className="text-xs text-[#5F6B76] mt-1">
            Telemetry envelopes, structural load metrics, and overhaul history across the AEMME skyline grid.
          </p>
        </div>
      </div>

      {/* Asset Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {assets.map((asset) => {
          const isWarning = asset.status === 'Warning';

          return (
            <div
              key={asset.id}
              className={cn(
                'rounded bg-[#FFFFFF] border transition-all p-4 space-y-4 shadow-xs relative',
                isWarning
                  ? 'border-[#F3DCB1] border-t-4 border-t-[#B7791F]'
                  : 'border-[#DDE3E8] hover:border-[#B8D3E5]'
              )}
            >
              {/* Top Banner */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#89939D] font-bold">
                      {asset.id}
                    </span>
                    <StatusBadge status={asset.status} size="sm" />
                  </div>
                  <h3 className="text-sm font-bold text-[#17212B] mt-1">{asset.name}</h3>
                  <div className="text-[10px] font-mono text-[#89939D]">{asset.location}</div>
                </div>

                <div className="text-right font-mono">
                  <div className="text-[10px] text-[#89939D] uppercase">Health</div>
                  <div
                    className={cn(
                      'text-sm font-bold',
                      asset.health < 75 ? 'text-[#B7791F]' : 'text-[#3F7D5A]'
                    )}
                  >
                    {asset.health} / 100
                  </div>
                </div>
              </div>

              {/* Telemetry Metrics 2x2 Grid */}
              <div className="grid grid-cols-2 gap-2 p-2.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] font-mono text-xs">
                {/* Vibration */}
                <div className="space-y-0.5">
                  <span className="text-[10px] text-[#89939D] uppercase flex items-center gap-1">
                    <Activity className="w-3 h-3" />
                    Vibration
                  </span>
                  <div
                    className={cn(
                      'font-bold',
                      isWarning ? 'text-[#B7791F]' : 'text-[#17212B]'
                    )}
                  >
                    {asset.vibration.toFixed(1)} mm/s
                  </div>
                </div>

                {/* Temperature */}
                <div className="space-y-0.5">
                  <span className="text-[10px] text-[#89939D] uppercase flex items-center gap-1">
                    <Thermometer className="w-3 h-3" />
                    Temperature
                  </span>
                  <div
                    className={cn(
                      'font-bold',
                      asset.temperature > 60 ? 'text-[#B7791F]' : 'text-[#17212B]'
                    )}
                  >
                    {asset.temperature}°C
                  </div>
                </div>

                {/* Stress */}
                <div className="space-y-0.5 pt-2 border-t border-[#DDE3E8]">
                  <span className="text-[10px] text-[#89939D] uppercase flex items-center gap-1">
                    <Gauge className="w-3 h-3" />
                    Stress
                  </span>
                  <div className="text-[#17212B] font-medium">{asset.stress}</div>
                </div>

                {/* Alignment */}
                <div className="space-y-0.5 pt-2 border-t border-[#DDE3E8]">
                  <span className="text-[10px] text-[#89939D] uppercase flex items-center gap-1">
                    <Compass className="w-3 h-3" />
                    Alignment
                  </span>
                  <div
                    className={cn(
                      'font-medium truncate',
                      asset.alignment !== 'Nominal' ? 'text-[#B7791F]' : 'text-[#17212B]'
                    )}
                  >
                    {asset.alignment}
                  </div>
                </div>
              </div>

              {/* Maintenance & Critical Component Info */}
              <div className="space-y-1 text-xs font-mono text-[#5F6B76] border-t border-[#DDE3E8] pt-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#89939D]">Critical Component:</span>
                  <span className="text-[#17212B] font-semibold">{asset.criticalComponent}</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#89939D]">Last Maintenance:</span>
                  <span>{asset.lastMaintenanceDays}d ago ({asset.lastMaintenanceDate})</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-1">
                {isWarning ? (
                  <Link
                    href="/incidents/INV-2026-0047"
                    className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded bg-[#EDF4F8] hover:bg-[#D1E3EF] text-[#356B8C] border border-[#B8D3E5] text-xs font-mono font-semibold transition-colors"
                  >
                    <span>View Active Investigation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#3F7D5A] px-2 py-1 rounded bg-[#EAF4EE] border border-[#C2E2CC]">
                    <span className="flex items-center gap-1 font-medium">
                      <ShieldCheck className="w-3 h-3" />
                      Telemetry Nominal
                    </span>
                    <span>Installed {asset.installedDate}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
