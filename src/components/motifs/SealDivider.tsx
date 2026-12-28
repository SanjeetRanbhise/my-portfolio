import { FlyingRaijinSeal } from './FlyingRaijinSeal'
import { cn } from '../../utils/cn'

interface SealDividerProps {
  label?: string
  className?: string
}

export function SealDivider({ label, className }: SealDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('flex items-center gap-4 text-[#94A3B8]', className)}
    >
      <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D9142B]/70 to-[#F0B429]/75" />
      <div className="flex items-center gap-2.5">
        <FlyingRaijinSeal size={26} accent="gold" />
        {label && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#E2E8F0]">
            {label}
          </span>
        )}
        <span className="h-2 w-2 rotate-45 border border-[#38BDF8] bg-[#38BDF8]/40 shadow-[0_0_8px_#38BDF8]" />
      </div>
      <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#38BDF8]/65 to-[#F0B429]/75" />
    </div>
  )
}
