'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface AcceptButtonProps {
  onAccept: () => void
}

export default function AcceptButton({ onAccept }: AcceptButtonProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })

  const handleNoHover = (e: React.MouseEvent) => {
    const button = e.currentTarget
    const rect = button.getBoundingClientRect()
    const x = Math.random() * 200 - 100
    const y = Math.random() * 200 - 100
    setNoButtonPosition({ x, y })
  }

  const handleYesClick = () => {
    onAccept()
  }

  const handleObvioClick = () => {
    onAccept()
  }

  return (
    <div className="flex gap-4 justify-center items-center relative h-16">
      {/* Yes Button */}
      <motion.button
        onClick={handleYesClick}
        className="px-8 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        whileHover={{ 
          scale: 1.05,
          boxShadow: "0 0 20px rgba(236, 72, 153, 0.5)"
        }}
        whileTap={{ scale: 0.95 }}
      >
        Sí 💕
      </motion.button>

      {/* Obviously Yes Button */}
      <motion.button
        onClick={handleObvioClick}
        className="px-8 py-3 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        whileHover={{ 
          scale: 1.05,
          boxShadow: "0 0 20px rgba(168, 85, 247, 0.5)"
        }}
        whileTap={{ scale: 0.95 }}
      >
        Obvio que sí ✨
      </motion.button>

      {/* No Button (runs away) */}
      <motion.button
        onMouseEnter={handleNoHover}
        animate={{
          x: noButtonPosition.x,
          y: noButtonPosition.y,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="px-6 py-3 bg-gray-300 text-gray-600 rounded-full text-sm font-medium opacity-50 cursor-not-allowed"
      >
        No
      </motion.button>
    </div>
  )
}