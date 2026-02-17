'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ArrowRight, RotateCcw, CheckCircle, XCircle, MinusCircle } from 'lucide-react'

interface Option {
  id: string
  text: string
  result: 'success' | 'neutral' | 'failure'
  explanation: string
}

interface Scenario {
  id: string
  title: string
  industry: string
  context: string
  gatekeeperLine: string
  options: Option[]
}

interface ScenarioCardProps {
  scenario: Scenario
  onComplete: (result: 'success' | 'neutral' | 'failure') => void
}

export function ScenarioCard({ scenario, onComplete }: ScenarioCardProps) {
  const [selectedOption, setSelectedOption] = useState<Option | null>(null)
  const [showResult, setShowResult] = useState(false)

  const handleSelect = (option: Option) => {
    setSelectedOption(option)
    setShowResult(true)
    onComplete(option.result)
  }

  const handleReset = () => {
    setSelectedOption(null)
    setShowResult(false)
  }

  const getResultIcon = (result: string) => {
    switch (result) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-accent" />
      case 'failure':
        return <XCircle className="w-5 h-5 text-color-error" />
      default:
        return <MinusCircle className="w-5 h-5 text-color-warning" />
    }
  }

  return (
    <div className="bg-raised border border-border-default rounded-8 p-6 space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-base text-accent border border-border-default">
            {scenario.industry}
          </span>
          <h3 className="mt-2 text-lg font-semibold text-primary">{scenario.title}</h3>
        </div>
        {showResult && (
          <button
            onClick={handleReset}
            className="p-2 hover:bg-hover rounded interactive"
            title="Try again"
          >
            <RotateCcw className="w-4 h-4 text-secondary" />
          </button>
        )}
      </div>

      <div className="space-y-3">
        <p className="text-sm text-secondary leading-relaxed">{scenario.context}</p>
        <div className="bg-base border border-border-default rounded-8 p-4">
          <p className="text-sm text-tertiary italic">"{scenario.gatekeeperLine}"</p>
        </div>
      </div>

      {!showResult ? (
        <div className="space-y-2">
          <p className="text-xs font-medium text-tertiary uppercase tracking-wider">Choose your response:</p>
          <div className="grid gap-2">
            {scenario.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleSelect(option)}
                className={cn(
                  'flex items-center justify-between p-3 text-left text-sm rounded-8 border',
                  'border-border-default hover:border-accent hover:bg-hover',
                  'interactive transition-all'
                )}
              >
                <span className="text-primary pr-4">{option.text}</span>
                <ArrowRight className="w-4 h-4 text-tertiary flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="animate-fade-in space-y-3">
          <div className={cn(
            'flex items-center gap-2 p-3 rounded-8 border',
            selectedOption.result === 'success' ? 'bg-accent/10 border-accent/30' :
            selectedOption.result === 'failure' ? 'bg-color-error/10 border-color-error/30' :
            'bg-color-warning/10 border-color-warning/30'
          )}>
            {getResultIcon(selectedOption.result)}
            <span className={cn(
              'text-sm font-medium',
              selectedOption.result === 'success' ? 'text-accent' :
              selectedOption.result === 'failure' ? 'text-color-error' :
              'text-color-warning'
            )}>
              {selectedOption.result === 'success' ? 'Excellent approach' :
               selectedOption.result === 'failure' ? 'Gatekeeper blocked' :
               'Partial success'}
            </span>
          </div>
          <p className="text-sm text-secondary leading-relaxed">{selectedOption.explanation}</p>
        </div>
      )}
    </div>
  )
}