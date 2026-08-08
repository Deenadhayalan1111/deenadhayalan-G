import React, { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'

interface IntroVideoProps {
  isComplete: boolean
  isMuted: boolean
  onComplete: () => void
}

const INTRO_VIDEO_SRC = '/intro.mp4'

export const IntroVideo: React.FC<IntroVideoProps> = ({ isComplete, isMuted, onComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const topBarRef = useRef<HTMLDivElement>(null)
  const bottomBarRef = useRef<HTMLDivElement>(null)
  
  const [hasStarted, setHasStarted] = useState(false)
  const [showSkipButton, setShowSkipButton] = useState(false)
  const [isBuffering, setIsBuffering] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const [isMetadataLoaded, setIsMetadataLoaded] = useState(false)
  
  const hasCompleted = useRef(false)
  const activeTimeline = useRef<gsap.core.Timeline | null>(null)
  const skipTimerRef = useRef<number | null>(null)
  const errorTimerRef = useRef<number | null>(null)
  const isMutedRef = useRef(isMuted)

  // Keep isMutedRef in sync with the prop
  useEffect(() => { isMutedRef.current = isMuted }, [isMuted])

  // Exit transition
  const runExitTransition = useCallback((forceQuick = false) => {
    if (hasCompleted.current) return
    hasCompleted.current = true

    // Clear timers
    if (skipTimerRef.current) window.clearTimeout(skipTimerRef.current)
    if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current)

    const overlay = overlayRef.current
    const video = videoRef.current
    const topBar = topBarRef.current
    const bottomBar = bottomBarRef.current

    if (!overlay || !video) {
      onComplete()
      return
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // When forceQuick=true (video error/missing), skip GSAP entirely and call onComplete directly.
    // GSAP .to() calls with duration:0 can fail to fire onComplete reliably in some environments.
    if (forceQuick || prefersReduced) {
      if (video) {
        video.loop = true
        video.muted = isMutedRef.current
        video.play().catch(() => {})
      }
      onComplete()
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (video) {
          video.loop = true
          video.muted = isMutedRef.current // use ref to get current value without stale closure
          video.play().catch(() => {})
        }
        onComplete()
      },
    })
    
    activeTimeline.current = tl

    // Fade out volume and animate visual boundaries
    tl.to(video, {
      volume: 0,
      duration: 0.8,
      ease: 'power2.out',
    })
    .to(overlay, {
      opacity: 0.85,
      duration: 0.4,
      ease: 'power2.inOut',
    }, '-=0.8')
    .to(topBar, {
      y: '-100%',
      duration: 0.6,
      ease: 'power2.inOut',
    }, '-=0.4')
    .to(bottomBar, {
      y: '100%',
      duration: 0.6,
      ease: 'power2.inOut',
    }, '-=0.6')
    .to(overlay, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
    })
  }, [onComplete]) // isMuted read via isMutedRef, no need in deps

  const handleEnterClick = () => {
    const video = videoRef.current
    if (!video) return

    setHasStarted(true)

    // Unmute, reset playhead, and play original audio track
    video.muted = false
    video.volume = 0
    video.currentTime = 0
    
    video.play().catch(() => {
      // Autoplay / play policy failure fallback
      video.muted = true
      video.play().catch(() => {
        setVideoError(true)
        runExitTransition(true)
      })
    })

    // Fade audio volume in over 1 second
    gsap.to(video, { volume: 1, duration: 1.0, ease: 'power1.inOut' })

    // Reveal Skip Intro button after 3 seconds
    skipTimerRef.current = window.setTimeout(() => {
      setShowSkipButton(true)
    }, 3000)
  }

  const handleSkipClick = () => {
    runExitTransition()
  }

  // Session skipping on initial render (if sessionStorage indicates completed)
  useEffect(() => {
    if (isComplete) {
      setHasStarted(true)
      setShowSkipButton(false)
      const video = videoRef.current
      if (video) {
        video.loop = true
        video.muted = isMuted
        video.play().catch(() => {})
      }
    }
  }, [isComplete, isMuted])

  // Synchronize global mute state updates after intro has completed
  useEffect(() => {
    const video = videoRef.current
    if (video && isComplete) {
      video.muted = isMuted
    }
  }, [isMuted, isComplete])

  // Scrolling lock/unlock during active intro
  useEffect(() => {
    if (isComplete || !hasStarted) return

    const preventScroll = (e: Event) => e.preventDefault()
    const preventKeys = (e: KeyboardEvent) => {
      const scrollKeys = ['ArrowUp', 'ArrowDown', 'Space', 'PageUp', 'PageDown', 'Home', 'End', 'Tab']
      if (scrollKeys.includes(e.key)) e.preventDefault()
    }

    document.body.style.overflow = 'hidden'

    window.addEventListener('wheel', preventScroll, { passive: false })
    window.addEventListener('touchmove', preventScroll, { passive: false })
    window.addEventListener('keydown', preventKeys, { passive: false })

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('wheel', preventScroll)
      window.removeEventListener('touchmove', preventScroll)
      window.removeEventListener('keydown', preventKeys)
    }
  }, [isComplete, hasStarted])

  // Active tab Visibility optimization (Tab switching / backgrounding tab)
  useEffect(() => {
    const handleVisibilityChange = () => {
      const video = videoRef.current
      if (!video) return
      
      if (document.hidden) {
        video.pause()
      } else {
        // Only resume playing if not scrolled past threshold (Hero section visibility)
        if (isComplete) {
          const scrollY = window.scrollY
          const threshold = window.innerHeight * 1.2
          if (scrollY <= threshold) {
            video.play().catch(() => {})
          }
        } else if (hasStarted) {
          video.play().catch(() => {})
        }
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [isComplete, hasStarted])

  // Scroll threshold check for video pause optimization (Mobile/Tablet power saving)
  useEffect(() => {
    if (!isComplete) return

    const video = videoRef.current
    if (!video) return

    const handleScroll = () => {
      const scrollY = window.scrollY
      const threshold = window.innerHeight * 1.2
      
      if (scrollY > threshold) {
        if (!video.paused) video.pause()
      } else {
        if (video.paused) video.play().catch(() => {})
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isComplete])

  // Video element event listeners (Ended, Error, Buffering loader, Metadata)
  useEffect(() => {
    const video = videoRef.current
    if (!video || isComplete) return

    // Safety timeout: transition immediately if loading metadata takes longer than 1 second
    errorTimerRef.current = window.setTimeout(() => {
      if (!isMetadataLoaded && !hasCompleted.current) {
        setVideoError(true)
        runExitTransition(true)
      }
    }, 1000)

    const handleLoadedMetadata = () => {
      setIsMetadataLoaded(true)
      if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current)
    }

    const handleEnded = () => runExitTransition()
    
    const handleError = () => {
      setVideoError(true)
      runExitTransition(true)
    }

    const handleWaiting = () => setIsBuffering(true)
    const handlePlaying = () => setIsBuffering(false)
    const handleCanPlay = () => setIsBuffering(false)

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('ended', handleEnded)
    video.addEventListener('error', handleError)
    video.addEventListener('waiting', handleWaiting)
    video.addEventListener('playing', handlePlaying)
    video.addEventListener('canplay', handleCanPlay)

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('ended', handleEnded)
      video.removeEventListener('error', handleError)
      video.removeEventListener('waiting', handleWaiting)
      video.removeEventListener('playing', handlePlaying)
      video.removeEventListener('canplay', handleCanPlay)
      if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current)
    }
  }, [runExitTransition, isComplete, isMetadataLoaded])

  // Cleanup active GSAP timelines on unmount
  useEffect(() => {
    return () => {
      if (activeTimeline.current) activeTimeline.current.kill()
      if (skipTimerRef.current) window.clearTimeout(skipTimerRef.current)
      if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current)
    }
  }, [])

  const containerStyle: React.CSSProperties = isComplete ? {
    zIndex: -2,
    pointerEvents: 'none',
    background: 'transparent',
    position: 'fixed',
    inset: 0,
    overflow: 'hidden',
  } : {
    zIndex: 50,
    pointerEvents: 'all',
    background: '#060101',
    position: 'fixed',
    inset: 0,
    overflow: 'hidden',
  }

  const shouldBeMuted = isComplete ? isMuted : !hasStarted

  // Precalculated styles for cinematic bars transition (if complete, hidden offscreen immediately)
  const barTransformStyle = isComplete ? 'translateY(100%)' : 'none'
  const topBarTransformStyle = isComplete ? 'translateY(-100%)' : 'none'

  return (
    <div style={containerStyle}>
      {/* Cinematic letter-box bars (slide away when complete) */}
      <div
        ref={topBarRef}
        className="absolute top-0 left-0 right-0 z-10 bg-black gpu"
        style={{ height: '4vh', transform: topBarTransformStyle }}
      />
      <div
        ref={bottomBarRef}
        className="absolute bottom-0 left-0 right-0 z-10 bg-black gpu"
        style={{ height: '4vh', transform: barTransformStyle }}
      />

      {/* Intro & Background video */}
      {!videoError && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full gpu"
          style={{ objectFit: 'cover', zIndex: 1 }}
          src={INTRO_VIDEO_SRC}
          muted={shouldBeMuted}
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        />
      )}

      {/* Fallback screen if video fails */}
      {videoError && !isComplete && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-[#060101]">
          <div className="text-center">
            <h1 className="text-hero font-display mb-4" style={{ fontSize: 'clamp(2rem, 6vw, 5rem)' }}>
              G DEENADHAYALAN
            </h1>
            <p className="text-muted" style={{ color: 'var(--color-text-muted)' }}>
              Full Stack Engineer
            </p>
          </div>
        </div>
      )}

      {/* Premium Enter Experience Overlay */}
      {!hasStarted && !isComplete && (
        <div
          onClick={handleEnterClick}
          className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-[#060101]/30 backdrop-blur-2xl animate-fade-in cursor-pointer"
          style={{
            background: 'radial-gradient(circle at center, rgba(10, 2, 2, 0.4) 0%, rgba(6, 1, 1, 0.95) 100%)',
          }}
        >
          <div
            className="w-full max-w-lg p-10 rounded-2xl text-center relative overflow-hidden border"
            style={{
              background: 'rgba(255, 51, 34, 0.02)',
              borderColor: 'rgba(255, 51, 34, 0.12)',
              boxShadow: '0 25px 70px rgba(0, 0, 0, 0.8), inset 0 0 40px rgba(255, 51, 34, 0.03)',
            }}
          >
            <h1 
              className="font-display mb-2 animate-pulse-glow"
              style={{ 
                fontSize: 'clamp(2rem, 5vw, 3.8rem)', 
                fontWeight: 800,
                letterSpacing: '-0.025em',
                background: 'var(--gradient-hero)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              G DEENADHAYALAN
            </h1>
            <p className="text-xs font-mono mb-8 uppercase tracking-[0.2em]" style={{ color: 'var(--color-text-muted)' }}>
              Full Stack Engineer
            </p>

            <div className="flex flex-col items-center select-none pointer-events-none">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 animate-pulse" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-sm font-semibold tracking-[0.15em] uppercase text-white animate-pulse">
                Click Anywhere to Begin
              </span>
              <p className="text-[10px] mt-2 font-mono uppercase tracking-[0.1em]" style={{ color: 'var(--color-text-ghost)' }}>
                Sound On 🔊
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Buffering loader spinner */}
      {isBuffering && hasStarted && !isComplete && (
        <div className="absolute inset-0 flex items-center justify-center z-40 bg-black/40 backdrop-blur-sm pointer-events-none">
          <div className="flex flex-col items-center gap-3">
            <div
              className="w-10 h-10 rounded-full border-2 border-transparent animate-spin"
              style={{
                borderTopColor: 'var(--color-electric)',
                borderRightColor: 'var(--color-purple)',
              }}
            />
            <span className="text-xs font-mono text-white/50 tracking-wider">Buffering...</span>
          </div>
        </div>
      )}

      {/* Skip Intro button */}
      {showSkipButton && !isComplete && (
        <button
          onClick={handleSkipClick}
          className="absolute bottom-[8vh] right-[8vw] z-30 px-5 py-2.5 rounded-full border text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:bg-white/10 active:scale-95 cursor-pointer flex items-center gap-2 text-white"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)',
          }}
        >
          Skip Intro ➔
        </button>
      )}

      {/* Transition overlay — fills during exit */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-20 opacity-0 pointer-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255, 51, 34, 0.15) 0%, rgba(6, 1, 1, 0.9) 70%, var(--color-abyss) 100%)',
        }}
      />
    </div>
  )
}
