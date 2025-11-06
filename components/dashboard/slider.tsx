'use client'

import type React from "react"
import { useCallback, useRef } from "react"
import clsx from "clsx"

export type SliderPanel = {
  id: string
  labelledBy: string
  content: React.ReactNode
}

type SliderProps = {
  activeIndex: number
  panels: SliderPanel[]
  onSwipe?: (direction: "prev" | "next") => void
}

export function Slider({ activeIndex, panels, onSwipe }: SliderProps) {
  const startX = useRef<number | null>(null)
  const currentX = useRef<number | null>(null)

  const resetTouch = useCallback(() => {
    startX.current = null
    currentX.current = null
  }, [])

  const handleTouchStart = useCallback((event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0]
    startX.current = touch.clientX
    currentX.current = touch.clientX
  }, [])

  const handleTouchMove = useCallback((event: React.TouchEvent<HTMLDivElement>) => {
    if (startX.current === null) return
    currentX.current = event.touches[0].clientX
  }, [])

  const handleTouchEnd = useCallback(() => {
    if (startX.current === null || currentX.current === null) {
      resetTouch()
      return
    }
    const delta = currentX.current - startX.current
    if (Math.abs(delta) > 50 && onSwipe) {
      if (delta < 0) {
        onSwipe("next")
      } else {
        onSwipe("prev")
      }
    }
    resetTouch()
  }, [onSwipe, resetTouch])

  const handleTouchCancel = useCallback(() => {
    resetTouch()
  }, [resetTouch])

  return (
    <div
      className="relative flex-1 overflow-hidden px-6 pb-16 pt-10 max-sm:px-4 max-sm:pb-12 max-sm:pt-6"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      <div
        className={clsx(
          "flex h-full w-full gap-0 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)]",
        )}
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {panels.map((panel, index) => (
          <section
            key={panel.id}
            role="tabpanel"
            id={panel.id}
            aria-labelledby={panel.labelledBy}
            aria-hidden={activeIndex !== index}
            tabIndex={-1}
            className="min-w-full max-w-full shrink-0 px-1 outline-none"
          >
            {panel.content}
          </section>
        ))}
      </div>
    </div>
  )
}
