'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface CountDownTimerProps {
  targetDate: string
}

export default function CountDownTimer({ targetDate }: CountDownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime()
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
    >
      <h3 className="text-center text-lg font-semibold text-gray-700 mb-4">
        ⏰ Tiempo para nuestra cita especial
      </h3>
      <div className="flex justify-center gap-4 md:gap-8">
        {[
          { value: timeLeft.days, label: 'Días' },
          { value: timeLeft.hours, label: 'Horas' },
          { value: timeLeft.minutes, label: 'Minutos' },
          { value: timeLeft.seconds, label: 'Segundos' }
        ].map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="text-center"
          >
            <motion.div
              className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg flex items-center justify-center shadow-md"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-2xl md:text-3xl font-bold text-gray-800">
                {item.value}
              </span>
            </motion.div>
            <p className="text-xs md:text-sm text-gray-600 mt-2">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}