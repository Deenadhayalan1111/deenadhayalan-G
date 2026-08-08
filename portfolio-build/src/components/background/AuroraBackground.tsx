import React, { useEffect, useRef } from 'react'

export const AuroraBackground: React.FC = () => {
  const mouseGlowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf: number
    let targetX = 50
    let targetY = 50
    let currentX = 50
    let currentY = 50

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 100
      targetY = (e.clientY / window.innerHeight) * 100
    }

    const animate = () => {
      currentX = lerp(currentX, targetX, 0.06)
      currentY = lerp(currentY, targetY, 0.06)
      if (mouseGlowRef.current) {
        const px = (currentX / 100) * window.innerWidth
        const py = (currentY / 100) * window.innerHeight
        mouseGlowRef.current.style.transform = `translate3d(calc(${px}px - 50%), calc(${py}px - 50%), 0)`
      }
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      className="fixed inset-0 pointer-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Base background overlay for video blend & text readability */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(6, 1, 1, 0.3) 0%, rgba(6, 1, 1, 0.75) 75%, var(--color-abyss) 100%)',
        }}
      />

      {/* Aurora 1 — Crimson top-left */}
      <div
        className="absolute animate-aurora-1"
        style={{
          inset: 0,
          background: 'radial-gradient(ellipse 65% 55% at 10% 40%, rgba(255, 51, 34, 0.15) 0%, transparent 70%)',
        }}
      />

      {/* Aurora 2 — Sunset Orange top-right */}
      <div
        className="absolute animate-aurora-2"
        style={{
          inset: 0,
          background: 'radial-gradient(ellipse 55% 65% at 88% 15%, rgba(255, 102, 51, 0.12) 0%, transparent 70%)',
        }}
      />

      {/* Aurora 3 — Amber bottom-center */}
      <div
        className="absolute animate-aurora-3"
        style={{
          inset: 0,
          background: 'radial-gradient(ellipse 50% 55% at 55% 88%, rgba(255, 170, 68, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Center ambient glow — always visible */}
      <div
        className="absolute animate-pulse-glow"
        style={{
          top: '25%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(900px, 70vw)',
          height: 'min(600px, 45vh)',
          background: 'radial-gradient(ellipse, rgba(255, 51, 34, 0.05) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
        }}
      />

      {/* Floating glass orbs */}
      <div
        className="absolute animate-float"
        style={{
          top: '8%',
          right: '12%',
          width: 'clamp(100px, 14vw, 200px)',
          height: 'clamp(100px, 14vw, 200px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 30%, rgba(255, 51, 34, 0.08) 0%, transparent 70%)',
          border: '1px solid rgba(255, 51, 34, 0.1)',
          boxShadow: '0 0 40px rgba(255, 51, 34, 0.06), inset 0 0 40px rgba(255, 51, 34, 0.04)',
          filter: 'blur(1px)',
          animationDuration: '8s',
        }}
      />
      <div
        className="absolute animate-float-delayed"
        style={{
          bottom: '18%',
          left: '8%',
          width: 'clamp(70px, 10vw, 160px)',
          height: 'clamp(70px, 10vw, 160px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 70% 30%, rgba(255, 102, 51, 0.06) 0%, transparent 70%)',
          border: '1px solid rgba(255, 102, 51, 0.08)',
          boxShadow: '0 0 30px rgba(255, 102, 51, 0.05)',
          filter: 'blur(1px)',
        }}
      />
      <div
        className="absolute animate-float"
        style={{
          top: '52%',
          right: '4%',
          width: 'clamp(50px, 7vw, 120px)',
          height: 'clamp(50px, 7vw, 120px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 170, 68, 0.06) 0%, transparent 70%)',
          border: '1px solid rgba(255, 170, 68, 0.08)',
          filter: 'blur(1px)',
          animationDuration: '10s',
          animationDelay: '2s',
        }}
      />
      <div
        className="absolute animate-float-delayed"
        style={{
          top: '70%',
          left: '40%',
          width: 'clamp(30px, 4vw, 80px)',
          height: 'clamp(30px, 4vw, 80px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 51, 136, 0.05) 0%, transparent 70%)',
          border: '1px solid rgba(255, 51, 136, 0.06)',
          animationDuration: '11s',
          animationDelay: '4s',
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 51, 34, 0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 51, 34, 0.015) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 80% 80% at center, rgba(0,0,0,0.7) 0%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at center, rgba(0,0,0,0.7) 0%, transparent 100%)',
        }}
      />

      {/* Mouse-following glow */}
      <div
        ref={mouseGlowRef}
        className="absolute pointer-none"
        style={{
          left: 0,
          top: 0,
          transform: 'translate3d(calc(50vw - 50%), calc(50vh - 50%), 0)',
          width: 'min(700px, 90vw)',
          height: 'min(700px, 90vh)',
          background: 'radial-gradient(circle, rgba(255, 51, 34, 0.03) 0%, transparent 65%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.6,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
