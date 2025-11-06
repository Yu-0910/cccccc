'use client'

import { useCallback, useEffect, useState } from "react"

export function MobilePreviewToggle() {
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    if (document.body.classList.contains("force-mobile")) {
      setIsActive(true)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle("force-mobile", isActive)
    return () => {
      document.body.classList.remove("force-mobile")
    }
  }, [isActive])

  const handleClick = useCallback(() => {
    setIsActive(prev => !prev)
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-40 max-md:static max-md:mt-8 max-md:flex max-md:justify-center">
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isActive}
        className="inline-flex items-center gap-3 border border-[#444] bg-black/80 px-5 py-3 text-xs font-black uppercase tracking-[0.3em] text-[#ffff44] shadow-[0_16px_32px_rgba(0,0,0,0.35)] transition-colors hover:border-[#ffff44] hover:text-black hover:bg-[#ffff44]"
      >
        スマホ表示: {isActive ? "ON" : "OFF"}
      </button>
    </div>
  )
}
