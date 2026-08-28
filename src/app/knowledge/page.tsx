'use client';

import React, { useState } from 'react';
import { Search, ArrowRight, Database } from 'lucide-react';
import { useSimulation } from '@/lib/simulationStore';
import { cn } from '@/lib/utils';

export default function KnowledgePage() {
  const { knowledgeDocs, openDocDrawer } = useSimulation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');

  const filteredDocs = knowledgeDocs.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.summary.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = selectedType === 'All' || doc.type === selectedType;

    return matchesSearch && matchesType;
  });

  const docTypes = ['All', 'Maintenance Manual', 'Equipment Manual', 'Standard Operating Procedure', 'Maintenance Report', 'Historical Incident'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#DDE3E8] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#17212B]">
              Engineering Knowledge Base (RAG Corpus)
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EDF4F8] text-[#356B8C] border border-[#B8D3E5] font-semibold">
              5 INDEXED MANUALS
            </span>
          </div>
          <p className="text-xs text-[#5F6B76] mt-1">
            Standard operating procedures, OEM specifications, and historical maintenance audit records.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#3F7D5A] font-medium">
          <Database className="w-3.5 h-3.5" />
          <span>Vector Index: Healthy (100% Synced)</span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-3 bg-[#FFFFFF] border border-[#DDE3E8] rounded shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#89939D]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search engineering documents..."
            className="w-full bg-[#F8FAFC] border border-[#DDE3E8] focus:border-[#356B8C] focus:bg-[#FFFFFF] rounded pl-9 pr-3 py-1.5 text-xs text-[#17212B] placeholder-[#89939D] transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {docTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={cn(
                'px-2.5 py-1 rounded text-xs font-mono transition-colors border',
                selectedType === type
                  ? 'bg-[#EDF4F8] text-[#356B8C] border-[#B8D3E5] font-semibold'
                  : 'bg-[#F8FAFC] text-[#5F6B76] hover:text-[#17212B] border-[#DDE3E8]'
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="p-5 rounded bg-[#FFFFFF] border border-[#DDE3E8] hover:border-[#B8D3E5] transition-colors space-y-4 flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              {/* Header & Badges */}
              <div className="flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#356B8C] px-2 py-0.5 rounded bg-[#EDF4F8] border border-[#B8D3E5]">
                    {doc.code}
                  </span>
                  <span className="text-[#89939D] text-[10px] uppercase">
                    {doc.type}
                  </span>
                </div>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#EAF4EE] text-[#3F7D5A] border border-[#C2E2CC] font-medium">
                  {doc.status}
                </span>
              </div>

              {/* Title & Summary */}
              <div>
                <h3 className="text-sm font-bold text-[#17212B]">{doc.title}</h3>
                <p className="text-xs text-[#5F6B76] leading-relaxed mt-1">
                  {doc.summary}
                </p>
              </div>

              {/* Indexed Sections Preview */}
              <div className="p-2.5 rounded bg-[#F8FAFC] border border-[#DDE3E8] space-y-1 font-mono text-[11px]">
                <div className="text-[10px] text-[#89939D] uppercase font-semibold">
                  Available Sections ({doc.sections.length})
                </div>
                {doc.sections.map((sec) => (
                  <div key={sec.sectionNumber} className="text-[#5F6B76] truncate">
                    • §{sec.sectionNumber} {sec.heading}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Metadata & Read Button */}
            <div className="pt-3 border-t border-[#DDE3E8] flex items-center justify-between text-xs font-mono">
              <div className="text-[#89939D] text-[11px]">
                <span>{doc.version} • Updated {doc.lastUpdated}</span>
              </div>
              <button
                onClick={() => openDocDrawer(doc)}
                className="flex items-center gap-1 text-[#356B8C] hover:text-[#2C5B77] font-semibold hover:underline"
              >
                <span>Read Full Document</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
