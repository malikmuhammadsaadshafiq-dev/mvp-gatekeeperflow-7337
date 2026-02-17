'use client'

import { X, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-8 border shadow-lg',
        'bg-raised border-border-default text-primary',
        type === 'success' ? 'border-l-4 border-l-accent' : 'border-l-4 border-l-color-error'
      )}>
        {type === 'success' ? (
          <CheckCircle className="w-4 h-4 text-accent" />
        ) : (
          <AlertCircle className="w-4 h-4 text-color-error" />
        )}
        <span className="text-sm font-medium">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 p-1 hover:bg-hover rounded interactive"
        >
          <X className="w-3 h-3 text-secondary" />
        </button>
      </div>
    </div>
  )
}