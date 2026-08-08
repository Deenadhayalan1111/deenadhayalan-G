import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Lerp for smooth animations */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/** Map a value from one range to another */
export function mapRange(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  return ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin
}

/** Detect if the device supports touch */
export function isTouchDevice(): boolean {
  return typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
}

/** Detect if device has a fine pointer (Desktop / Laptop with mouse/trackpad) */
export function isDesktopDevice(): boolean {
  if (typeof window === 'undefined') return false

  const hasFinePointer = window.matchMedia('(pointer: fine)').matches
  const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches

  if (hasFinePointer) return true
  if (hasCoarsePointer && !hasFinePointer) return false

  return !('ontouchstart' in window || navigator.maxTouchPoints > 0)
}

/** Detect if reduced motion is preferred */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false
}

/** Detect mobile viewport */
export function isMobile(): boolean {
  return typeof window !== 'undefined' && window.innerWidth < 768
}

/** Detect tablet viewport */
export function isTablet(): boolean {
  return typeof window !== 'undefined' && window.innerWidth >= 768 && window.innerWidth < 1024
}

/** Format a date string for display */
export function formatDate(date: string): string {
  if (date === 'Present') return 'Present'
  try {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  } catch {
    return date
  }
}

/** Stagger delay generator for lists */
export function staggerDelay(index: number, baseDelay = 0.1): number {
  return index * baseDelay
}
