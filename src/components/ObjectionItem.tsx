'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ChevronDown, MessageSquare } from 'lucide-react'

interface ObjectionItemProps {
  category: string
  objection: string
  rebuttal: string
}

export function ObjectionItem({ category, objection, rebuttal }: ObjectionItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-border-default rounded-8 overflow-hidden interactive">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-hover text-left"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-base text-accent border border-border-default">
            {category}
          </span>
          <span className="text-sm font-medium text-primary">{objection}</span>
        </div>
        <ChevronDown className={cn(
          'w-4 h-4 text-secondary transition-transform duration-200',
          isOpen && 'rotate-180'
        )} />
      </button>
      
      {isOpen && (
        <div className="px-4 pb-4 animate-fade-in">
          <div className="pt-2 border-t border-border-default">
            <div className="flex gap-3 mt-3">
              <MessageSquare className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-tertiary uppercase tracking-wider mb-1">Response</p>
                <p className="text-sm text-secondary leading-relaxed">{rebuttal}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}