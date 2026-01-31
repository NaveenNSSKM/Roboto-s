'use client'

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export default function ButterflyAnimation() {
  const [windowHeight, setWindowHeight] = useState(1000)

  useEffect(() => {
    const updateHeight = () => setWindowHeight(document.documentElement.scrollHeight - window.innerHeight)
    updateHeight()
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  const { scrollYProgress } = useScroll()

  // Smooth scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  })

  // Control points for the journey
  // 0.0 -> Start (Top)
  // 0.2 -> Middle of Clay Sections
  // 0.5 -> Event Engine Start
  // 1.0 -> End of Event Engine (Bottom)

  // Butterfly movement path
  const x = useTransform(smoothProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    ["10%", "30%", "80%", "10%", "90%", "50%"] // Left to Right swings
  )
  
  const y = useTransform(smoothProgress, [0, 1], ["5vh", "95vh"])
  const rotate = useTransform(smoothProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [0, 25, -25, 20, -20, 0])
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.8, 1.3, 1])

  const [isClient, setIsClient] = useState(false)
  useEffect(() => setIsClient(true), [])

  if (!isClient) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] w-full h-full overflow-hidden">
      {/* Scroll-following Path (Dot-Dot Lined) */}
      <svg className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none">
        <motion.path
          d="M 10% 5% Q 30% 25% 90% 45% T 10% 65% T 90% 85% T 50% 95%"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeDasharray="8,8"
          style={{ pathLength: smoothProgress }}
        />
      </svg>

      <motion.div
        style={{
          left: x,
          top: y,
          rotate,
          scale,
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        <div className="relative w-24 h-24">
          {/* Wings */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            animate={{ 
              scaleX: [1, 0.1, 1],
              skewY: [0, 10, 0, -10, 0]
            }}
            transition={{ 
              duration: 0.25, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            <img
              src="/intelous-main-logo-animation.png"
              alt="Butterfly Logo"
              className="w-full h-auto drop-shadow-[0_10px_10px_rgba(0,0,0,0.2)]"
            />
          </motion.div>

          {/* Fairy Dust */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-white rounded-full mix-blend-screen"
              style={{
                boxShadow: "0 0 6px rgba(255, 255, 255, 0.9)",
                top: "50%",
                left: "50%",
              }}
              animate={{
                x: [0, (Math.random() - 0.5) * 150],
                y: [0, (Math.random() - 0.5) * 150],
                opacity: [1, 0],
                scale: [1, 0]
              }}
              transition={{
                duration: 0.8 + Math.random(),
                repeat: Infinity,
                delay: Math.random()
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
