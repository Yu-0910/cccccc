'use client'

import type React from "react"
import { useCallback, useMemo } from "react"
import clsx from "clsx"
import type { DashboardTab } from "@/lib/npb-dashboard-types"

type TabItem = {
  id: DashboardTab
  label: string
  panelId: string
}

type TopTabsProps = {
  tabs: TabItem[]
  activeTab: DashboardTab
  onTabChange: (tab: DashboardTab) => void
}

export function TopTabs({ tabs, activeTab, onTabChange }: TopTabsProps) {
  const orderedTabs = useMemo(() => tabs.map(tab => tab.id), [tabs])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const currentIndex = orderedTabs.indexOf(activeTab)
      if (currentIndex === -1) return

      switch (event.key) {
        case "ArrowRight": {
          event.preventDefault()
          onTabChange(orderedTabs[(currentIndex + 1) % orderedTabs.length])
          break
        }
        case "ArrowLeft": {
          event.preventDefault()
          onTabChange(orderedTabs[(currentIndex - 1 + orderedTabs.length) % orderedTabs.length])
          break
        }
        case "Home": {
          event.preventDefault()
          onTabChange(orderedTabs[0])
          break
        }
        case "End": {
          event.preventDefault()
          onTabChange(orderedTabs[orderedTabs.length - 1])
          break
        }
        default:
          break
      }
    },
    [activeTab, onTabChange, orderedTabs],
  )

  return (
    <div
      className="sticky top-0 z-30 grid grid-cols-3 gap-3 border-b border-[#333] bg-black/90 px-6 py-4 backdrop-blur-lg shadow-[0_12px_28px_rgba(0,0,0,0.55)] max-lg:grid-cols-2 max-sm:grid-cols-1"
      role="tablist"
      aria-label="NPB リーダータブ"
      onKeyDown={handleKeyDown}
    >
      {tabs.map(({ id, label, panelId }) => {
        const isActive = id === activeTab
        return (
          <button
            key={id}
            type="button"
            className={clsx(
              "relative inline-flex min-h-[48px] items-center justify-center border border-[#333] bg-[#111] px-4 py-2 text-[0.95rem] font-black uppercase tracking-[0.18em] transition-colors duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffff44]/70",
              "hover:text-white",
              isActive
                ? "bg-[#ffff44] text-black shadow-[inset_0_0_0_2px_rgba(0,0,0,0.65)]"
                : "text-[#bdbdbd]",
            )}
            role="tab"
            aria-selected={isActive}
            aria-controls={panelId}
            id={`tab-${id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(id)}
          >
            {label}
            {isActive ? (
              <span className="absolute -bottom-3 left-0 h-[3px] w-full bg-[#ffff44]" aria-hidden />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

