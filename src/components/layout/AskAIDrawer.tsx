'use client';

import React, { useState } from 'react';
import { Sparkles, X, Search, ArrowRight, CornerDownLeft, Database } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { AI_KNOWLEDGE_QUERIES } from '@/lib/simulationData';
import { AIQueryResponse } from '@/lib/types';

export function AskAIDrawer() {
  const { isAskAIOpen, setIsAskAIOpen, openDocDrawer } = useSimulation();
  const [queryText, setQueryText] = useState('');
  const [selectedResponse, setSelectedResponse] = useState<AIQueryResponse | null>(
    AI_KNOWLEDGE_QUERIES[0]
  );

  if (!isAskAIOpen) return null;

  const handleSelectQuestion = (q: string) => {
    setQueryText(q);
    const match = AI_KNOWLEDGE_QUERIES.find(
      (item) => item.question.toLowerCase() === q.toLowerCase()
    );
    if (match) {
      setSelectedResponse(match);
    } else {
      setSelectedResponse({
        question: q,
        answer: `Infrastructure query processed across 5 telemetry feeds and 5 engineering manuals. Active anomaly isolated on Tower 04 (Incident INV-2026-0047). All other parameters within standard ISO 10816 vibration guidelines.`,
        telemetryEvidence: [
          { label: 'Active Anomaly', value: 'Tower 04 (INV-2026-0047)' },
          { label: 'Vibration', value: '7.8 mm/s' },
          { label: 'Telemetry Envelope', value: 'Nominal for TWR 01,02,03,05' },
        ],
        sources: [
          { title: 'Bearing Maintenance Manual', code: 'MP-B17-04', section: '§4.2', relevance: 91 },
        ],
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryText.trim()) return;
    handleSelectQuestion(queryText.trim());
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/30 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-[#FFFFFF] border-l border-[#DDE3E8] h-full flex flex-col shadow-xl animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-4 border-b border-[#DDE3E8] flex items-center justify-between bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-[#EDF4F8] border border-[#B8D3E5] flex items-center justify-center text-[#356B8C]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#89939D]">
                Skylink Intelligence Assistant
              </div>
              <h2 className="text-sm font-semibold text-[#17212B]">
                Infrastructure Copilot & Telemetry Query
              </h2>
            </div>
          </div>
          <button
            onClick={() => setIsAskAIOpen(false)}
            className="p-1.5 rounded hover:bg-[#EDF4F8] text-[#5F6B76] hover:text-[#17212B] border border-transparent hover:border-[#DDE3E8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Query Input Bar */}
        <div className="p-4 border-b border-[#DDE3E8] bg-[#FFFFFF]">
          <form onSubmit={handleSubmit} className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#89939D]" />
            <input
              type="text"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Ask about asset health, anomalies, procedures..."
              className="w-full bg-[#F8FAFC] border border-[#DDE3E8] focus:border-[#356B8C] focus:bg-[#FFFFFF] rounded pl-9 pr-9 py-2 text-xs text-[#17212B] placeholder-[#89939D] transition-colors"
            />
            <button
              type="submit"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5F6B76] hover:text-[#17212B]"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Quick Questions Pills */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="text-[10px] font-mono uppercase text-[#89939D] self-center mr-1">
              Suggested:
            </span>
            {AI_KNOWLEDGE_QUERIES.map((q) => (
              <button
                key={q.question}
                onClick={() => handleSelectQuestion(q.question)}
                className="text-[11px] px-2 py-1 rounded bg-[#F8FAFC] hover:bg-[#EDF4F8] text-[#5F6B76] hover:text-[#356B8C] border border-[#DDE3E8] hover:border-[#B8D3E5] transition-colors truncate max-w-[280px]"
              >
                {q.question}
              </button>
            ))}
          </div>
        </div>

        {/* Query Response Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {selectedResponse && (
            <>
              {/* Question Banner */}
              <div className="p-3 rounded bg-[#F8FAFC] border border-[#DDE3E8]">
                <div className="text-[10px] font-mono uppercase text-[#89939D]">Active Query</div>
                <div className="text-xs font-semibold text-[#17212B] mt-0.5">
                  {selectedResponse.question}
                </div>
              </div>

              {/* Structured AI Answer */}
              <div className="p-4 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#356B8C] flex items-center gap-1.5 font-semibold">
                  <Database className="w-3 h-3" />
                  <span>Synthesized Operational Intelligence</span>
                </div>
                <p className="text-xs leading-relaxed text-[#17212B]">
                  {selectedResponse.answer}
                </p>
              </div>

              {/* Telemetry Evidence Grid */}
              {selectedResponse.telemetryEvidence && (
                <div className="space-y-2">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#89939D]">
                    Correlated Sensor Evidence
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedResponse.telemetryEvidence.map((t) => (
                      <div
                        key={t.label}
                        className="p-2.5 rounded bg-[#FFFFFF] border border-[#DDE3E8] font-mono shadow-xs"
                      >
                        <div className="text-[10px] text-[#89939D] uppercase">{t.label}</div>
                        <div className="text-xs font-semibold text-[#17212B] mt-0.5">{t.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Source Documents Cited */}
              {selectedResponse.sources && selectedResponse.sources.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#89939D]">
                    Citations ({selectedResponse.sources.length} Engineering Sources)
                  </div>
                  <div className="space-y-2">
                    {selectedResponse.sources.map((src) => (
                      <div
                        key={src.code}
                        className="p-3 rounded bg-[#FFFFFF] border border-[#DDE3E8] flex items-center justify-between shadow-xs"
                      >
                        <div>
                          <div className="font-semibold text-[#17212B] flex items-center gap-2">
                            <span>{src.title}</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#EDF4F8] text-[#356B8C] border border-[#B8D3E5]">
                              {src.code}
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-[#89939D] mt-0.5">
                            {src.section} • Relevance: {src.relevance}%
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setIsAskAIOpen(false);
                            openDocDrawer(src.code);
                          }}
                          className="flex items-center gap-1 text-[11px] font-mono text-[#356B8C] hover:text-[#2C5B77] hover:underline font-semibold"
                        >
                          <span>View Source</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
