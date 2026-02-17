'use client'

import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  accent?: boolean
}

export function StatCard({ title, value, subtitle, trend, trendValue, accent }: StatCardProps) {
  return (
    <div className={cn(
      'bg-raised border rounded-8 p-4',
      accent ? 'border-accent/30 bg-accent/5' : 'border-border-default'
    )}>
      <p className="text-xs font-medium text-tertiary uppercase tracking-wider">{title}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <span className={cn(
          'text-2xl font-bold tabular-nums',
          accent ? 'text-accent' : 'text-primary'
        )}>
          {value}
        </span>
        {trend && trendValue && (
          <span className={cn(
            'flex items-center text-xs font-medium',
            trend === 'up' ? 'text-accent' : trend === 'down' ? 'text-color-error' : 'text-secondary'
          )}>
            {trend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> :
             trend === 'down' ? <TrendingDown className="w-3 h-3 mr-1" /> :
             <Minus className="w-3 h-3 mr-1" />}
            {trendValue}
          </span>
        )}
      </div>
      {subtitle && (
        <p className="mt-1 text-xs text-secondary">{subtitle}</p>
      )}
    </div>
  )
}