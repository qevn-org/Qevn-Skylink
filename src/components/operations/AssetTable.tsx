'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, TrendingUp, Minus } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { StatusBadge } from '@/components/common/StatusBadge';
import { cn } from '@/lib/utils';

export function AssetTable() {
  const { assets } = useSimulation();

  return (
    <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs overflow-hidden">
      <div className="p-4 border-b border-[#DDE3E8] flex items-center justify-between bg-[#FFFFFF]">
        <div>
          <h3 className="text-sm font-semibold text-[#17212B]">Monitored Asset Fleet</h3>
          <p className="text-xs text-[#5F6B76] mt-0.5">
            5 Transmission Pylons across Sector North and South Valley
          </p>
        </div>
        <Link
          href="/assets"
          className="text-xs font-mono text-[#356B8C] hover:text-[#2C5B77] flex items-center gap-1 font-medium"
        >
          <span>Full Asset Telemetry</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#DDE3E8] text-[10px] font-mono uppercase tracking-wider text-[#89939D]">
              <th className="py-2.5 px-4 font-semibold">Asset ID & Name</th>
              <th className="py-2.5 px-4 font-semibold">Status</th>
              <th className="py-2.5 px-4 font-semibold">Health Index</th>
              <th className="py-2.5 px-4 font-semibold">Vibration (RMS)</th>
              <th className="py-2.5 px-4 font-semibold">Temperature</th>
              <th className="py-2.5 px-4 font-semibold">Last Maintenance</th>
              <th className="py-2.5 px-4 font-semibold">Trend</th>
              <th className="py-2.5 px-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DDE3E8] font-mono bg-[#FFFFFF]">
            {assets.map((asset) => {
              const isWarning = asset.status === 'Warning';
              return (
                <tr
                  key={asset.id}
                  className={cn(
                    'transition-colors relative',
                    isWarning
                      ? 'bg-[#FFFFFF] hover:bg-[#FDF6EA]/40'
                      : 'hover:bg-[#F8FAFC]'
                  )}
                >
                  {/* Asset ID & Name */}
                  <td className="py-3 px-4 relative">
                    {/* Left subtle indicator for Warning asset */}
                    {isWarning && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#B7791F]" />
                    )}
                    <div className="flex items-center gap-2">
                      {isWarning ? (
                        <div className="w-2 h-2 rounded-full bg-[#B7791F] shrink-0" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-[#3F7D5A] shrink-0" />
                      )}
                      <div>
                        <span className="font-bold text-[#17212B] font-sans text-xs">
                          {asset.name}
                        </span>
                        <div className="text-[10px] text-[#89939D]">{asset.criticalComponent}</div>
                      </div>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="py-3 px-4">
                    <StatusBadge status={asset.status} size="sm" />
                  </td>

                  {/* Health Index */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'font-bold text-xs',
                          asset.health < 75 ? 'text-[#B7791F]' : 'text-[#3F7D5A]'
                        )}
                      >
                        {asset.health}
                      </span>
                      <div className="w-14 h-1.5 bg-[#F1F5F8] rounded-full overflow-hidden border border-[#DDE3E8]">
                        <div
                          className={cn(
                            'h-full rounded-full',
                            asset.health < 75 ? 'bg-[#B7791F]' : 'bg-[#3F7D5A]'
                          )}
                          style={{ width: `${asset.health}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Vibration */}
                  <td className="py-3 px-4">
                    <span
                      className={cn(
                        'font-mono font-medium',
                        isWarning ? 'text-[#B7791F] font-bold' : 'text-[#17212B]'
                      )}
                    >
                      {asset.vibration.toFixed(1)} mm/s
                    </span>
                  </td>

                  {/* Temperature */}
                  <td className="py-3 px-4">
                    <span
                      className={cn(
                        'font-mono',
                        asset.temperature > 60 ? 'text-[#B7791F] font-semibold' : 'text-[#5F6B76]'
                      )}
                    >
                      {asset.temperature}°C
                    </span>
                  </td>

                  {/* Last Maintenance */}
                  <td className="py-3 px-4 text-[#5F6B76]">
                    <span>{asset.lastMaintenanceDays}d ago</span>
                    <span className="text-[10px] text-[#89939D] block">
                      {asset.lastMaintenanceDate}
                    </span>
                  </td>

                  {/* Trend */}
                  <td className="py-3 px-4">
                    {asset.trend === 'increasing' ? (
                      <span className="inline-flex items-center gap-1 text-[#B7791F] text-[11px] font-semibold">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+17.8%</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#89939D] text-[11px]">
                        <Minus className="w-3.5 h-3.5" />
                        <span>Stable</span>
                      </span>
                    )}
                  </td>

                  {/* Action */}
                  <td className="py-3 px-4 text-right">
                    {isWarning ? (
                      <Link
                        href="/incidents/INV-2026-0047"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EDF4F8] hover:bg-[#D1E3EF] text-[#356B8C] border border-[#B8D3E5] text-[11px] font-sans font-medium transition-colors"
                      >
                        <span>Investigate</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    ) : (
                      <Link
                        href="/assets"
                        className="text-[#89939D] hover:text-[#5F6B76] text-[11px] font-sans"
                      >
                        Inspect
                      </Link>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
