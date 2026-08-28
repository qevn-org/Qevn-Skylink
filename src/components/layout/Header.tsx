'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, User } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { DemoController } from './DemoController';

export function Header() {
  const { isAskAIOpen, setIsAskAIOpen } = useSimulation();
  const [timeStr, setTimeStr] = useState('10:24:18');

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTimeStr(
        `${String(d.getUTCHours()).padStart(2, '0')}:${String(
          d.getUTCMinutes()
        ).padStart(2, '0')}:${String(d.getUTCSeconds()).padStart(2, '0')}`
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-14 bg-[#FFFFFF] border-b border-[#DDE3E8] px-6 flex items-center justify-between sticky top-0 z-20 select-none shadow-xs">
      {/* Left: Workspace & Grid Location */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#356B8C]" />
          <span className="text-xs font-mono uppercase tracking-wider text-[#89939D]">
            Workspace:
          </span>
          <span className="text-xs font-bold font-mono tracking-wide text-[#17212B]">
            AEMME SKYLINE
          </span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F8FAFC] text-[#5F6B76] border border-[#DDE3E8]">
            5 PYLONS ACTIVE
          </span>
        </div>
      </div>

      {/* Center: Live Demo Quick Controls */}
      <div className="flex items-center gap-3">
        <DemoController />
      </div>

      {/* Right: Live Sync, Ask AI, User Badge */}
      <div className="flex items-center gap-3">
        {/* Live sync badge */}
        <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-[#F8FAFC] border border-[#DDE3E8] text-[11px] font-mono">
          <span className="flex items-center gap-1.5 text-[#3F7D5A] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3F7D5A]" />
            LIVE
          </span>
          <span className="text-[#DDE3E8]">|</span>
          <span className="text-[#5F6B76]">{timeStr}</span>
        </div>

        {/* Ask Infrastructure AI Button */}
        <button
          onClick={() => setIsAskAIOpen(!isAskAIOpen)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#17212B] border border-[#DDE3E8] hover:border-[#356B8C] text-xs font-medium transition-colors group shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#356B8C]" />
          <span>Ask Infrastructure AI</span>
          <kbd className="hidden sm:inline-block px-1 py-0.2 text-[9px] font-mono bg-[#F8FAFC] text-[#89939D] rounded border border-[#DDE3E8]">
            ⌘K
          </kbd>
        </button>

        {/* User / Persona Badge */}
        <div className="flex items-center gap-2 pl-3 border-l border-[#DDE3E8]">
          <div className="w-6 h-6 rounded bg-[#F8FAFC] border border-[#DDE3E8] flex items-center justify-center text-[#5F6B76]">
            <User className="w-3.5 h-3.5" />
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-medium text-[#17212B] leading-none">
              Engineering Operations
            </div>
            <div className="text-[10px] font-mono text-[#89939D] mt-0.5">
              Operator #EO-884
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
