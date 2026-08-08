import React from 'react'
import { isDesktopDevice } from '@/lib/utils'

type CursorVariant = 'default' | 'hover' | 'click' | 'text' | 'link'

interface CustomCursorProps {
  variant: CursorVariant
  isVisible: boolean
  registerOuter: (el: HTMLElement | null) => void
  registerInner: (el: HTMLElement | null) => void
  registerGlow: (el: HTMLElement | null) => void
}

const variantConfig: Record<CursorVariant, {
  scale: string
  opacity: number
  borderColor: string
  dotColor: string
  dotGlow: string
  ringGlow: string
}> = {
  default: {
    scale: 'scale(1)',
    opacity: 1,
    borderColor: 'rgba(79,139,255,0.6)',
    dotColor: '#4f8bff',
    dotGlow: 'rgba(79,139,255,0.8)',
    ringGlow: 'rgba(79,139,255,0.4)',
  },
  hover: {
    scale: 'scale(1.6)',
    opacity: 0.9,
    borderColor: 'rgba(79,139,255,0.9)',
    dotColor: '#4f8bff',
    dotGlow: 'rgba(79,139,255,0.9)',
    ringGlow: 'rgba(79,139,255,0.5)',
  },
  click: {
    scale: 'scale(0.85)',
    opacity: 1,
    borderColor: 'rgba(139,92,246,1)',
    dotColor: '#8b5cf6',
    dotGlow: 'rgba(139,92,246,0.8)',
    ringGlow: 'rgba(139,92,246,0.5)',
  },
  text: {
    scale: 'scale(0.5)',
    opacity: 0.7,
    borderColor: 'rgba(255,255,255,0.7)',
    dotColor: 'white',
    dotGlow: 'rgba(255,255,255,0.6)',
    ringGlow: 'rgba(255,255,255,0.3)',
  },
  link: {
    scale: 'scale(1.4)',
    opacity: 0.8,
    borderColor: 'rgba(34,211,238,0.8)',
    dotColor: '#22d3ee',
    dotGlow: 'rgba(34,211,238,0.8)',
    ringGlow: 'rgba(34,211,238,0.4)',
  },
}

/**
 * CustomCursor — purely declarative for variant/visibility.
 * Position is driven externally by the useCustomCursor hook
 * via direct DOM style.transform mutations (no React re-renders per frame).
 */
export const CustomCursor: React.FC<CustomCursorProps> = ({
  variant,
  isVisible,
  registerOuter,
  registerInner,
  registerGlow,
}) => {
  if (!isDesktopDevice()) return null

  const cfg = variantConfig[variant]

  return (
    <>
      {/* Outer ring — smoothed position, spring scale */}
      <div
        ref={registerOuter}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 999998,
          pointerEvents: 'none',
          userSelect: 'none',
          willChange: 'transform',
          opacity: isVisible ? cfg.opacity : 0,
          transition: 'opacity 0.15s',
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            border: `2px solid ${cfg.borderColor}`,
            transform: `translate(-50%, -50%) ${cfg.scale}`,
            boxShadow: `0 0 20px ${cfg.ringGlow}`,
            transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-color 0.15s, box-shadow 0.15s',
            mixBlendMode: 'difference',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Inner dot — raw position (instant, zero lag) */}
      <div
        ref={registerInner}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 999999,
          pointerEvents: 'none',
          userSelect: 'none',
          willChange: 'transform',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.10s',
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: cfg.dotColor,
            transform: 'translate(-50%, -50%)',
            boxShadow: `0 0 8px ${cfg.dotGlow}`,
            transition: 'background 0.1s, box-shadow 0.1s',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Glow trail — smoothed, low-opacity ambient */}
      <div
        ref={registerGlow}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 999997,
          pointerEvents: 'none',
          userSelect: 'none',
          willChange: 'transform',
          opacity: isVisible ? (variant === 'hover' ? 0.15 : 0.08) : 0,
          transition: 'opacity 0.2s',
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(79,139,255,0.6) 0%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(12px)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </>
  )
}
