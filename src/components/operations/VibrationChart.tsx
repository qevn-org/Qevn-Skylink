'use client';

import React, { useState } from 'react';
import { TOWER_04_36H_TELEMETRY } from '@/lib/simulationData';
import { TrendingUp, AlertCircle } from 'lucide-react';

export function VibrationChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const data = TOWER_04_36H_TELEMETRY;
  const width = 800;
  const height = 240;
  const padding = { top: 25, right: 30, bottom: 35, left: 45 };

  const minVal = 6.0;
  const maxVal = 8.2;

  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const getX = (idx: number) => padding.left + (idx / (data.length - 1)) * chartW;
  const getY = (val: number) => padding.top + chartH - ((val - minVal) / (maxVal - minVal)) * chartH;

  // Generate path data
  const baselinePath = data.reduce(
    (acc, d, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.vibrationBaseline)}`,
    ''
  );

  const signalPath = data.reduce(
    (acc, d, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.vibration)}`,
    ''
  );

  const thresholdY = getY(7.5);

  const yTicks = [6.0, 6.5, 7.0, 7.5, 8.0];
  const activeData = hoveredIdx !== null ? data[hoveredIdx] : data[data.length - 1];

  return (
    <div className="bg-[#FFFFFF] border border-[#DDE3E8] rounded p-5 space-y-4 shadow-xs">
      {/* Header with Title and Telemetry Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#DDE3E8] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-[#17212B]">
              Tower 04 — Vibration Telemetry Trend (36h Horizon)
            </h3>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FDF6EA] text-[#B7791F] border border-[#F3DCB1] font-semibold">
              CRITICAL BEARING B17
            </span>
          </div>
          <p className="text-xs text-[#5F6B76] mt-0.5">
            Root-mean-square velocity recorded via tri-axial accelerometer VIB-T04-B17
          </p>
        </div>

        {/* Highlight Metrics */}
        <div className="flex items-center gap-4 font-mono">
          <div className="text-right">
            <div className="text-[10px] text-[#89939D] uppercase">
              {hoveredIdx !== null ? `${activeData.timestamp} Signal` : 'Current Signal'}
            </div>
            <div className="text-sm font-bold text-[#B7791F]">
              {activeData.vibration.toFixed(2)} mm/s
            </div>
          </div>
          <div className="h-6 w-px bg-[#DDE3E8]" />
          <div className="text-right">
            <div className="text-[10px] text-[#89939D] uppercase">Deviation vs Baseline</div>
            <div className="text-sm font-bold text-[#B7791F] flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +{(((activeData.vibration - activeData.vibrationBaseline) / activeData.vibrationBaseline) * 100).toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* High-Precision Interactive SVG Chart */}
      <div className="relative w-full overflow-hidden select-none">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {/* Grid lines (horizontal) */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="#F1F5F8"
                  strokeWidth="1"
                />
                <text
                  x={padding.left - 8}
                  y={y + 3}
                  textAnchor="end"
                  fill="#89939D"
                  fontSize="10"
                  fontFamily="var(--font-jetbrains-mono)"
                >
                  {tick.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* ISO Action Threshold reference line at 7.5 mm/s */}
          <line
            x1={padding.left}
            y1={thresholdY}
            x2={width - padding.right}
            y2={thresholdY}
            stroke="#B7791F"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <text
            x={width - padding.right}
            y={thresholdY - 6}
            textAnchor="end"
            fill="#B7791F"
            fontSize="10"
            fontFamily="var(--font-jetbrains-mono)"
            fontWeight="bold"
          >
            ISO Action Threshold (7.50 mm/s)
          </text>

          {/* Historical Baseline Line (dashed grey) */}
          <path
            d={baselinePath}
            fill="none"
            stroke="#89939D"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Active Signal Line (industrial blue) */}
          <path
            d={signalPath}
            fill="none"
            stroke="#356B8C"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* X Axis Time Labels */}
          {data.map((d, idx) => {
            const x = getX(idx);
            // show every 2nd or 3rd label
            const showLabel = idx % 2 === 0 || idx === data.length - 1;
            return (
              <g key={d.timestamp}>
                {showLabel && (
                  <text
                    x={x}
                    y={height - 10}
                    textAnchor="middle"
                    fill="#89939D"
                    fontSize="10"
                    fontFamily="var(--font-jetbrains-mono)"
                  >
                    {d.timestamp.split(' ')[0]}
                  </text>
                )}
              </g>
            );
          })}

          {/* Data Points & Interactive Target Columns */}
          {data.map((d, idx) => {
            const x = getX(idx);
            const y = getY(d.vibration);
            const isHovered = hoveredIdx === idx;
            const isLast = idx === data.length - 1;

            return (
              <g
                key={idx}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
              >
                {/* Invisible hit column */}
                <rect
                  x={x - chartW / data.length / 2}
                  y={padding.top}
                  width={chartW / data.length}
                  height={chartH}
                  fill="transparent"
                />

                {/* Vertical hover guide */}
                {isHovered && (
                  <line
                    x1={x}
                    y1={padding.top}
                    x2={x}
                    y2={padding.top + chartH}
                    stroke="#DDE3E8"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}

                {/* Dot */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 6 : isLast ? 4 : 3}
                  fill={isHovered || isLast ? '#B7791F' : '#356B8C'}
                  stroke="#FFFFFF"
                  strokeWidth={isHovered ? 2 : 1.5}
                />
              </g>
            );
          })}
        </svg>

        {/* Floating Tooltip if hovering */}
        {hoveredIdx !== null && (
          <div
            className="absolute top-8 z-10 bg-[#FFFFFF] border border-[#DDE3E8] p-2.5 rounded shadow-lg font-mono text-xs space-y-1 pointer-events-none"
            style={{
              left: `${Math.min(Math.max(getX(hoveredIdx) - 80, 10), width - 180)}px`,
            }}
          >
            <div className="text-[#89939D] text-[10px] uppercase font-semibold">
              {activeData.timestamp}
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#5F6B76]">Vibration:</span>
              <span className="font-bold text-[#B7791F]">
                {activeData.vibration.toFixed(2)} mm/s
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#89939D]">Baseline:</span>
              <span className="text-[#89939D]">
                {activeData.vibrationBaseline.toFixed(2)} mm/s
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 pt-1 border-t border-[#DDE3E8]">
              <span className="text-[#5F6B76]">Temperature:</span>
              <span className="text-[#17212B] font-medium">
                {activeData.temperature.toFixed(1)}°C
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Chart Legend & Scientific Note */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#DDE3E8] text-[11px] font-mono text-[#5F6B76]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#356B8C]" />
            <span>Measured Velocity (mm/s)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#89939D] border-b border-dashed" />
            <span>Historical Baseline (6.62 mm/s)</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[#B7791F] font-medium">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Baseline deviation detected starting at T-24h (p &lt; 0.001)</span>
        </div>
      </div>
    </div>
  );
}
