import { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react'
import { motion, useMotionValue, animate, type AnimationPlaybackControls } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { smoothScrollToElement } from '../utils/scroll'

const slides = [
  {
    id: 1,
    image: '/hero-100.webp',
    mobileImage: '/hero-100-mobile.webp',
    alt: 'Internet Fibra GSI 100 Mega por R$ 52,50 ao mês',
    link: '#planos',
    planName: '100 Megas',
  },
  {
    id: 2,
    image: '/hero-300.webp',
    mobileImage: '/hero-300-mobile.webp',
    alt: 'Internet Fibra GSI 300 Mega por R$ 72,50 ao mês',
    link: '#planos',
    planName: '300 Megas',
  },
  {
    id: 3,
    image: '/hero-500.webp',
    mobileImage: '/hero-500-mobile.webp',
    alt: 'Internet Fibra GSI 500 Mega por R$ 102,50 ao mês — pague R$72,50 nos 2 primeiros meses',
    link: '#planos',
    planName: '500 Megas',
  },
]

interface HeroProps {
  onSelectPlan?: (planName: string) => void
}

const wrapIndex = (idx: number) => ((idx % slides.length) + slides.length) % slides.length

export default function Hero({ onSelectPlan }: HeroProps) {
  const [slideIndex, setSlideIndex] = useState(0)
  const [pendingTarget, setPendingTarget] = useState<{ dir: 1 | -1; index: number } | null>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const animControls = useRef<AnimationPlaybackControls | null>(null)
  const isTransitioning = useRef(false)

  const dragState = useRef<{
    pointerId: number
    startX: number
    startY: number
    lastX: number
    lastTime: number
    velocityX: number
    lockedAxis: 'x' | 'y' | null
  } | null>(null)
  const didDrag = useRef(false)

  const current = slides[slideIndex]
  const prevIndex = pendingTarget?.dir === -1 ? pendingTarget.index : wrapIndex(slideIndex - 1)
  const nextIndex = pendingTarget?.dir === 1 ? pendingTarget.index : wrapIndex(slideIndex + 1)

  // Reseta o deslocamento sincronizado antes do repaint ao trocar de slide (evita flicker)
  useLayoutEffect(() => {
    x.set(0)
    isTransitioning.current = false
  }, [slideIndex, x])

  useEffect(() => {
    return () => {
      animControls.current?.stop()
    }
  }, [])

  const transitionTo = useCallback(
    (dir: 1 | -1, targetIndex?: number) => {
      const width = containerRef.current?.offsetWidth || 0
      const resolvedTarget = targetIndex !== undefined ? wrapIndex(targetIndex) : wrapIndex(slideIndex + dir)

      if (resolvedTarget === slideIndex || width === 0) {
        animControls.current?.stop()
        animControls.current = animate(x, 0, {
          type: 'tween',
          ease: [0.32, 0.72, 0, 1],
          duration: 0.25,
        })
        return
      }

      isTransitioning.current = true
      setPendingTarget({ dir, index: resolvedTarget })

      const targetX = dir === 1 ? -width : width
      const remainingRatio = Math.min(1, Math.max(0.25, Math.abs(targetX - x.get()) / width))

      animControls.current?.stop()
      animControls.current = animate(x, targetX, {
        type: 'tween',
        ease: [0.32, 0.72, 0, 1],
        duration: 0.42 * remainingRatio,
        onComplete: () => {
          setPendingTarget(null)
          setSlideIndex(resolvedTarget)
        },
      })
    },
    [slideIndex, x]
  )

  // Troca de banner automática a cada 6s (pausa ao passar o mouse ou arrastar)
  useEffect(() => {
    if (isHovered || isDragging) return
    const timer = window.setInterval(() => {
      if (!isTransitioning.current) {
        transitionTo(1)
      }
    }, 6000)
    return () => window.clearInterval(timer)
  }, [isHovered, isDragging, transitionTo])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignora clique direito/meio e aguarda caso esteja finalizando transição
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (isTransitioning.current) return

    animControls.current?.stop()
    didDrag.current = false

    dragState.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      lockedAxis: null,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragState.current
    if (!state || state.pointerId !== e.pointerId) return

    const dx = e.clientX - state.startX
    const dy = e.clientY - state.startY

    if (state.lockedAxis === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      if (Math.abs(dx) > Math.abs(dy)) {
        state.lockedAxis = 'x'
        didDrag.current = true
        setIsDragging(true)
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          // Ignora se o navegador já liberou o ponteiro
        }
      } else {
        state.lockedAxis = 'y'
        return
      }
    }

    if (state.lockedAxis !== 'x') return

    const now = performance.now()
    const dt = now - state.lastTime
    if (dt > 0) {
      state.velocityX = (e.clientX - state.lastX) / dt
      state.lastX = e.clientX
      state.lastTime = now
    }

    const width = containerRef.current?.offsetWidth || 1
    const clampedDx = Math.max(-width, Math.min(width, dx))
    x.set(clampedDx)
  }

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const state = dragState.current
    if (!state || state.pointerId !== e.pointerId) return

    const wasHorizontal = state.lockedAxis === 'x'
    const dx = e.clientX - state.startX
    const velocityX = state.velocityX

    dragState.current = null
    if (wasHorizontal) {
      setIsDragging(false)
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId)
        }
      } catch {
        // Ignora
      }
    } else {
      return
    }

    const width = containerRef.current?.offsetWidth || 1
    const distanceThreshold = Math.min(60, width * 0.14)
    const velocityThreshold = 0.35
    const passedDistance = Math.abs(dx) > distanceThreshold
    const passedVelocity = Math.abs(velocityX) > velocityThreshold && Math.abs(dx) > 12 && Math.sign(dx) === Math.sign(velocityX)

    if (!cancelled && (passedDistance || passedVelocity)) {
      const dir: 1 | -1 = dx < 0 ? 1 : -1
      transitionTo(dir)
    } else {
      animControls.current?.stop()
      animControls.current = animate(x, 0, {
        type: 'tween',
        ease: [0.32, 0.72, 0, 1],
        duration: 0.28,
      })
    }
  }

  const handleSlideClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (didDrag.current) {
      didDrag.current = false
      return
    }
    onSelectPlan?.(current.planName)
    smoothScrollToElement(current.link, { offset: 85, duration: 700 })
  }

  const slots = [
    { slide: slides[prevIndex], offset: '-100%', role: 'prev' as const },
    { slide: current, offset: '0%', role: 'current' as const },
    { slide: slides[nextIndex], offset: '100%', role: 'next' as const },
  ]

  return (
    <section className="relative w-full bg-navy select-none">
      <div
        ref={containerRef}
        className={`relative w-full aspect-square md:aspect-[3/1] overflow-hidden group ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ touchAction: 'pan-y' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e, false)}
        onPointerCancel={(e) => finishDrag(e, true)}
        onDragStart={(e) => e.preventDefault()}
      >
        <motion.div style={{ x }} className="relative h-full w-full will-change-transform">
          {slots.map(({ slide, offset, role }) => {
            const isPrimary = role === 'current'
            const isLcp = isPrimary && slide.id === 1
            return (
              <div
                key={role}
                style={{ left: offset }}
                className="absolute top-0 h-full w-full"
              >
                <a
                  href={slide.link}
                  onClick={isPrimary ? handleSlideClick : (e) => e.preventDefault()}
                  className={`block h-full w-full ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                  draggable={false}
                  tabIndex={isPrimary ? 0 : -1}
                  aria-hidden={!isPrimary}
                >
                  <picture className="block h-full w-full select-none pointer-events-none">
                    <source media="(max-width: 767px)" srcSet={slide.mobileImage} type="image/webp" />
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      width={1920}
                      height={640}
                      draggable={false}
                      className="block h-full w-full object-cover select-none pointer-events-none"
                      loading="eager"
                      decoding={isLcp ? 'sync' : 'async'}
                      fetchPriority={isLcp ? 'high' : 'low'}
                    />
                  </picture>
                </a>
              </div>
            )
          })}
        </motion.div>

        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-navy-dark/70 px-3 py-1.5 backdrop-blur-sm"
        >
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={(e) => {
                e.stopPropagation()
                if (idx === slideIndex || isTransitioning.current) return
                const dir: 1 | -1 = idx > slideIndex ? 1 : -1
                transitionTo(dir, idx)
              }}
              aria-label={`Ir para banner ${idx + 1}`}
              className={`rounded-full transition-all duration-300 ${
                slideIndex === idx ? 'h-2 w-6 bg-brand' : 'h-2 w-2 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>

        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            if (!isTransitioning.current) transitionTo(-1)
          }}
          aria-label="Banner anterior"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-11 w-11 items-center justify-center rounded-md bg-navy-dark/70 text-white opacity-0 transition-all group-hover:opacity-100 hover:bg-brand"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            if (!isTransitioning.current) transitionTo(1)
          }}
          aria-label="Próximo banner"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 hidden sm:flex h-11 w-11 items-center justify-center rounded-md bg-navy-dark/70 text-white opacity-0 transition-all group-hover:opacity-100 hover:bg-brand"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  )
}
