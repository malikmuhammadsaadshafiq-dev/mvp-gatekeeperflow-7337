'use client';

import { cn } from "@/lib/utils";
import { Building2, MessageSquare, TrendingUp } from "lucide-react";

interface ObjectionCardProps {
  industry: string;
  objection: string;
  response: string;
  successRate: number;
  context: string;
}

export function ObjectionCard({ industry, objection, response, successRate, context }: ObjectionCardProps) {
  return (
    <div className="bg-[#141414] rounded-[8px] border border-white/[.08] p-4 hover:border-white/[.15] transition-colors interactive h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Building2 className="w-3 h-3 text-[#a78bfa]" />
          <span className="text-[12px] font-medium text-[#a1a1aa] uppercase tracking-wide">{industry}</span>
        </div>
        <div className="flex items-center gap-1 text-[#30a46c]">
          <TrendingUp className="w-3 h-3" />
          <span className="text-[11px] font-medium">{successRate}% success</span>
        </div>
      </div>
      
      <div className="mb-3">
        <div className="text-[12px] text-[#71717a] mb-1 flex items-center gap-1">
          <MessageSquare className="w-3 h-3" />
          Objection
        </div>
        <p className="text-[14px] text-white font-medium">"{objection}"</p>
      </div>

      <div className="mt-auto pt-3 border-t border-white/[.05]">
        <div className="text-[12px] text-[#71717a] mb-1">Counter-script</div>
        <p className="text-[13px] text-[#a1a1aa] leading-relaxed">{response}</p>
        <p className="text-[12px] text-[#71717a] mt-2 italic">{context}</p>
      </div>
    </div>
  );
}