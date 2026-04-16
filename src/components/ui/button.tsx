import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-semibold transition-all disabled:pointer-events-none disabled:opacity-40 active:scale-[0.97] select-none cursor-pointer border-0 font-sans',
  {
    variants: {
      variant: {
        gold:      'bg-wc-gold text-wc-bg shadow-[0_4px_20px_rgba(201,168,76,0.3)] hover:shadow-[0_6px_28px_rgba(201,168,76,0.45)] hover:-translate-y-px',
        ghost:     'bg-transparent text-wc-muted hover:text-wc-white',
        outline:   'bg-wc-card border border-[var(--border-c)] text-wc-muted hover:border-[var(--border-g)] hover:text-wc-white',
        danger:    'bg-wc-danger/10 border border-wc-danger/20 text-wc-danger hover:bg-wc-danger/20',
        wa:        'bg-wc-green/10 border border-wc-green/25 text-wc-green hover:bg-wc-green/20',
      },
      size: {
        sm:   'h-9  px-4  text-sm  rounded-xl',
        md:   'h-12 px-5  text-sm  rounded-2xl',
        lg:   'h-14 px-6  text-base rounded-2xl w-full',
        icon: 'size-10 rounded-xl',
      },
    },
    defaultVariants: { variant: 'gold', size: 'md' },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
    )
  }
)
Button.displayName = 'Button'
