'use client';

import React from 'react';
import { Activity, Thermometer, Gauge, Compass, Clock } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { cn } from '@/lib/utils';

export function SignalIntelligencePanel() {
  const { assets } = useSimulation();
  const tower4 = assets.find((a) => a.id === 'TWR-04') || assets[3];

  const signals = [
    {
      id: 'vibration',
      label: 'VIBRATION (RMS)',
      value: `${tower4.vibration.toFixed(1)} mm/s`,
      trend: '↑ Increasing (+17.8%)',
      baseline: '6.62 mm/s baseline',
      isAnomaly: tower4.vibration > 7.0,
      icon: Activity,
      sensorId: 'VIB-T04-B17',
    },
    {
      id: 'temperature',
      label: 'BEARING TEMPERATURE',
      value: `${tower4.temperature}°C`,
      trend: '↑ Increasing (+16°C)',
      baseline: '52°C nominal (19°C amb)',
      isAnomaly: tower4.temperature > 60,
      icon: Thermometer,
      sensorId: 'TH-T04-B17',
    },
    {
      id: 'stress',
      label: 'MECHANICAL STRESS',
      value: tower4.stress,
      trend: '— Within Bounds',
      baseline: '220 MPa max allowable',
      isAnomaly: tower4.stress !== 'Normal',
      icon: Gauge,
      sensorId: 'STR-T04-01',
    },
    {
      id: 'alignment',
      label: 'SHAFT ALIGNMENT',
      value: tower4.alignment,
      trend: '↗ 0.03mm offset',
      baseline: '< 0.05mm tolerance',
      isAnomaly: tower4.alignment !== 'Nominal',
      icon: Compass,
      sensorId: 'ALN-T04-AX',
    },
    {
      id: 'maintenance',
      label: 'LAST OVERHAUL',
      value: `${tower4.lastMaintenanceDays} days ago`,
      trend: 'Cycle overdue (>90d)',
      baseline: 'Overhaul cycle: 90-120d',
      isAnomaly: tower4.lastMaintenanceDays > 90,
      icon: Clock,
      sensorId: 'CMMS-HIST-04',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-[#DDE3E8] pb-2">
        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#17212B]">
          Signal Intelligence
        </h4>
        <span className="text-[10px] font-mono text-[#89939D]">5 CHANNELS SYNCD</span>
      </div>

      <div className="space-y-2.5">
        {signals.map((sig) => {
          const Icon = sig.icon;
          return (
            <div
              key={sig.id}
              className={cn(
                'p-3 rounded border transition-colors shadow-xs',
                sig.isAnomaly
                  ? 'bg-[#FFFFFF] border-[#F3DCB1] border-l-4 border-l-[#B7791F]'
                  : 'bg-[#FFFFFF] border-[#DDE3E8]'
              )}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-[#89939D]">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Icon className={cn('w-3.5 h-3.5', sig.isAnomaly ? 'text-[#B7791F]' : 'text-[#89939D]')} />
                  <span className={sig.isAnomaly ? 'text-[#17212B]' : 'text-[#5F6B76]'}>{sig.label}</span>
                </span>
                <span className="text-[9px] text-[#89939D]">{sig.sensorId}</span>
              </div>

              <div className="mt-1.5 flex items-baseline justify-between">
                <span
                  className={cn(
                    'font-mono text-base font-bold',
                    sig.isAnomaly ? 'text-[#B7791F]' : 'text-[#17212B]'
                  )}
                >
                  {sig.value}
                </span>
                <span
                  className={cn(
                    'text-[10px] font-mono font-medium',
                    sig.isAnomaly ? 'text-[#B7791F]' : 'text-[#5F6B76]'
                  )}
                >
                  {sig.trend}
                </span>
              </div>

              <div className="mt-1 text-[10px] font-mono text-[#89939D] border-t border-[#F1F5F8] pt-1">
                Ref: {sig.baseline}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
