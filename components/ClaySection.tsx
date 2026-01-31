'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

interface ClaySectionProps {
  title: string
  description: string
  index: number
}

export default function ClaySection({ title, description, index }: ClaySectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Evolution of the "clay" activity inside based on scroll
  const activityScale = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0.8, 1.1, 0.9])
  const activityRotate = useTransform(scrollYProgress, [0, 1], [-10, 10])

  return (
    <motion.section 
      ref={sectionRef}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center p-8 sticky top-0 bg-transparent"
    >
      <div className="bg-[#f0f4f8]/90 backdrop-blur-md p-12 rounded-[3rem] shadow-[20px_20px_60px_#d1d9e6,-20px_-20px_60px_#ffffff,inset_10px_10px_20px_rgba(255,255,255,0.5),inset_-10px_-10px_20px_rgba(0,0,0,0.05)] max-w-2xl w-full border border-white/40">
        <motion.div
          style={{ scale: activityScale }}
          className="mb-8"
        >
          <h2 className="text-5xl font-bold mb-6 text-slate-800 tracking-tight">{title}</h2>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            {description}
          </p>
        </motion.div>
        
        {/* Activity Area - Evolving Butterfly Interaction */}
        <div className="mt-8 h-64 relative overflow-hidden bg-slate-50/30 rounded-[2rem] flex items-center justify-center border border-white/50 shadow-inner">
          <motion.div
            style={{ 
              scale: activityScale,
              rotate: activityRotate
            }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative">
              <motion.img 
                src="/intelous-main-logo-animation.png"
                className="w-20 h-auto opacity-80"
                animate={{ 
                  y: [0, -20, 0],
                  filter: ["blur(0px)", "blur(2px)", "blur(0px)"]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
            </div>
            <span className="text-slate-400 text-sm font-medium uppercase tracking-widest">
              Stage {index + 1}: {index === 0 ? 'Larva' : index === 1 ? 'Chrysalis' : 'Flight'}
            </span>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
