'use client';

import React from 'react';
import { X, BookOpen, Cpu, CheckCircle2 } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';

export function RAGSourceDrawer() {
  const { selectedEvidenceForDrawer, selectedDocForDrawer, closeRAGDrawer } = useSimulation();

  if (!selectedEvidenceForDrawer && !selectedDocForDrawer) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/30 backdrop-blur-xs transition-opacity">
      <div className="w-full max-w-xl bg-[#FFFFFF] border-l border-[#DDE3E8] h-full flex flex-col shadow-xl animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="p-4 border-b border-[#DDE3E8] flex items-center justify-between bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-[#EDF4F8] border border-[#B8D3E5] flex items-center justify-center text-[#356B8C]">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#89939D]">
                Engineering Knowledge Context (RAG)
              </div>
              <h2 className="text-sm font-semibold text-[#17212B]">
                {selectedEvidenceForDrawer
                  ? selectedEvidenceForDrawer.documentTitle
                  : selectedDocForDrawer?.title}
              </h2>
            </div>
          </div>
          <button
            onClick={closeRAGDrawer}
            className="p-1.5 rounded hover:bg-[#EDF4F8] text-[#5F6B76] hover:text-[#17212B] border border-transparent hover:border-[#DDE3E8] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs text-[#5F6B76]">
          {/* EVIDENCE VIEW */}
          {selectedEvidenceForDrawer && (
            <>
              {/* Metadata strip */}
              <div className="grid grid-cols-3 gap-2 p-3 rounded bg-[#F8FAFC] border border-[#DDE3E8] font-mono text-[11px]">
                <div>
                  <div className="text-[#89939D] text-[10px] uppercase">Document Code</div>
                  <div className="text-[#17212B] font-semibold mt-0.5">
                    {selectedEvidenceForDrawer.documentCode}
                  </div>
                </div>
                <div>
                  <div className="text-[#89939D] text-[10px] uppercase">Section</div>
                  <div className="text-[#17212B] font-semibold mt-0.5">
                    {selectedEvidenceForDrawer.section.split('—')[0]}
                  </div>
                </div>
                <div>
                  <div className="text-[#89939D] text-[10px] uppercase">Vector Relevance</div>
                  <div className="text-[#3F7D5A] font-semibold mt-0.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {selectedEvidenceForDrawer.relevanceScore}% Match
                  </div>
                </div>
              </div>

              {/* Agent Attribution */}
              <div className="flex items-center gap-2 px-3 py-2 rounded bg-[#EDF4F8] border border-[#B8D3E5] text-[#356B8C]">
                <Cpu className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Retrieved & Synthesized by{' '}
                  <strong className="text-[#17212B]">{selectedEvidenceForDrawer.usedByAgent}</strong>
                </span>
              </div>

              {/* Retrieved Passage */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#89939D] flex items-center justify-between">
                  <span>Retrieved Passage from Corpus</span>
                  <span className="text-[#356B8C] font-mono">
                    {selectedEvidenceForDrawer.section}
                  </span>
                </div>
                <div className="p-4 rounded bg-[#F8FAFC] border border-[#DDE3E8] font-mono text-xs leading-relaxed text-[#17212B] border-l-2 border-l-[#356B8C]">
                  &ldquo;{selectedEvidenceForDrawer.retrievedPassage}&rdquo;
                </div>
              </div>

              {/* Why it matters / Reasoning Link */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#89939D]">
                  Why this evidence matters to the assessment
                </div>
                <div className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] text-[#5F6B76] leading-relaxed">
                  {selectedEvidenceForDrawer.whyItMatters}
                </div>
              </div>

              {/* Citations & Historical Context */}
              <div className="p-3 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-1 font-mono text-[11px]">
                <div className="text-[#89939D] uppercase text-[10px]">Citation Context</div>
                <div className="text-[#5F6B76]">
                  Indexed in Skylink Engineering Vector Database. Validated against operating records
                  for Tower 04.
                </div>
                {selectedEvidenceForDrawer.date && (
                  <div className="text-[#89939D] text-[10px]">
                    Document Date: {selectedEvidenceForDrawer.date}
                  </div>
                )}
              </div>
            </>
          )}

          {/* DOCUMENT FULL VIEW */}
          {selectedDocForDrawer && (
            <>
              <div className="grid grid-cols-3 gap-2 p-3 rounded bg-[#F8FAFC] border border-[#DDE3E8] font-mono text-[11px]">
                <div>
                  <div className="text-[#89939D] text-[10px] uppercase">Document Code</div>
                  <div className="text-[#17212B] font-semibold mt-0.5">
                    {selectedDocForDrawer.code}
                  </div>
                </div>
                <div>
                  <div className="text-[#89939D] text-[10px] uppercase">Version</div>
                  <div className="text-[#17212B] font-semibold mt-0.5">
                    {selectedDocForDrawer.version}
                  </div>
                </div>
                <div>
                  <div className="text-[#89939D] text-[10px] uppercase">Status</div>
                  <div className="text-[#3F7D5A] font-semibold mt-0.5">
                    {selectedDocForDrawer.status}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-[10px] font-mono uppercase text-[#89939D]">Document Summary</div>
                <p className="text-[#17212B] leading-relaxed">{selectedDocForDrawer.summary}</p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#DDE3E8]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#89939D]">
                  Indexed Sections ({selectedDocForDrawer.sections.length})
                </div>
                {selectedDocForDrawer.sections.map((sec) => (
                  <div
                    key={sec.sectionNumber}
                    className="p-3.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#356B8C]">
                        §{sec.sectionNumber} — {sec.heading}
                      </span>
                    </div>
                    <p className="font-mono text-xs leading-relaxed text-[#5F6B76]">
                      {sec.content}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-3.5 border-t border-[#DDE3E8] bg-[#F8FAFC] flex items-center justify-between">
          <span className="text-[10px] font-mono text-[#89939D]">
            SKYLINK RAG ENGINE v2.4 • TRACEABLE EVIDENCE
          </span>
          <button
            onClick={closeRAGDrawer}
            className="px-3 py-1 rounded bg-[#FFFFFF] hover:bg-[#F1F5F8] text-[#17212B] border border-[#DDE3E8] text-xs font-mono transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
