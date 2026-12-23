"use client"

import { useRef, useState, type ReactNode, type MouseEvent } from "react"
import { motion } from "framer-motion"

const Magnetic = ({ children, strength = 0.2 }: { children: ReactNode; strength?: number }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouse = (e: MouseEvent) => {
    if (!ref.current) return
    const { height, width, left, top } = ref.current.getBoundingClientRect()
    const middleX = e.clientX - (left + width / 2)
    const middleY = e.clientY - (top + height / 2)
    setPosition({ x: middleX * strength, y: middleY * strength })
  }

  return (
    <motion.div
      style={{ position: "relative", display: "inline-flex" }}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      animate={position}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  )
}

export default Magnetic
