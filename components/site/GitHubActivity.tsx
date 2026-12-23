"use client"

import { useEffect, useState } from "react"
import { GitHubCalendar, type Activity } from "react-github-calendar"
import type { BlockElement } from "react-activity-calendar"
import type { ComponentProps } from "react"

type CalendarProps = ComponentProps<typeof GitHubCalendar>

import GridSectionHeader from "./GridSectionHeader"
import { CONTENT } from "@/lib/site-content"


/* Colours matching the portfolio theme in light and dark mode. */
const theme = {
  light: ["#eceae3", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#242424", "#0e4429", "#006d32", "#26a641", "#39d353"],
}
const blockSize = 16

const GitHubActivity = () => {
  const [monthsToShow, setMonthsToShow] = useState(8)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const update = () => setIsDark(document.documentElement.classList.contains("dark"))
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth
      setMonthsToShow(w < 500 ? 4 : w < 640 ? 6 : 8)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const lastMonths = (contributions: Activity[]) => {
    const past = new Date()
    past.setMonth(past.getMonth() - monthsToShow)
    return contributions.filter((d) => new Date(d.date) >= past)
  }

  // Writes the contribution count inside each active day.
  const renderBlock = (block: BlockElement, activity: Activity) => {
                if (!activity.count) return block
                const y = Number(block.props.y ?? 0)
                const textColor = isDark ? "#ffffff" : activity.level <= 2 ? "#0f381e" : "#ffffff"
                return (
                  <g key={activity.date}>
                    {block}
                    <text
                      x={blockSize / 2}
                      y={y + blockSize / 2}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={activity.count > 99 ? 7 : activity.count > 9 ? 8.5 : 9.5}
                      fontWeight="700"
                      fill={textColor}
                      style={{ pointerEvents: "none", userSelect: "none" }}
                    >
                      {activity.count}
                    </text>
                  </g>
                )
              }

  return (
    <section className="mb-12 sm:mb-14">
      <div className="flex flex-col">
        <GridSectionHeader title="GitHub Activity" />
        <div className="overflow-x-auto rounded-2xl border border-md-outline/30 bg-md-surface-variant/30 p-5 text-md-on-surface-variant shadow-sm transition-colors duration-200 dark:bg-md-surface/50 sm:p-7">
          <div className="flex min-w-fit justify-start pr-4 sm:justify-center sm:pr-0">
            <GitHubCalendar
              username={CONTENT.github}
              blockSize={blockSize}
              blockMargin={4}
              blockRadius={3}
              fontSize={13}
              transformData={lastMonths}
              theme={theme}
              colorScheme={isDark ? "dark" : "light"}
              showColorLegend={false}
              showTotalCount={false}
              renderBlock={renderBlock as CalendarProps["renderBlock"]}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default GitHubActivity
