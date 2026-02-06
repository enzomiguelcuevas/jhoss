'use client'

import { motion } from 'framer-motion'

interface EnvelopeProps {
  onOpen: () => void
}

export default function Envelope({ onOpen }: EnvelopeProps) {
  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={onOpen}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Envelope Body */}
      <motion.div
        className="w-80 h-48 bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg shadow-2xl relative"
        initial={{ rotateY: 0 }}
        whileHover={{ rotateY: 5 }}
      >
        {/* Envelope Flap */}
        <motion.div
          className="absolute top-0 left-0 w-0 h-0 border-l-[160px] border-l-transparent border-r-[160px] border-r-transparent border-t-[80px] border-t-pink-300"
          animate={{
            rotateX: [0, 0, 45],
            transition: {
              duration: 0.6,
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 2
            }
          }}
        />
        
        {/* Heart Seal */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          animate={{
            scale: [1, 1.1, 1],
            transition: {
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <svg width="60" height="60" viewBox="0 0 24 24" fill="#ff69b4">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </motion.div>

        {/* Sparkles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-300 rounded-full"
            style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              transition: {
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut"
              }
            }}
          />
        ))}
      </motion.div>

      {/* Click Instruction */}
      <motion.p
        className="text-center mt-6 text-gray-600 text-sm"
        animate={{
          opacity: [0.5, 1, 0.5],
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        Haz clic para abrir tu invitación especial ✨
      </motion.p>
    </motion.div>
  )
}