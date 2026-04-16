import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'gold' | 'green' | 'muted'
}

export function Badge({ className, variant = 'gold', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold tracking-wide border',
        variant === 'gold'  && 'bg-[rgba(201,168,76,0.10)] text-[rgba(201,168,76,0.8)] border-[rgba(201,168,76,0.15)]',
        variant === 'green' && 'bg-[rgba(37,211,102,0.08)] text-[rgba(37,211,102,0.8)] border-[rgba(37,211,102,0.15)]',
        variant === 'muted' && 'bg-wc-card2 text-wc-muted border-[var(--border-c)]',
        className
      )}
      {...props}
    />
  )
}
