'use client'

import { useEffect } from 'react'
import confetti from 'canvas-confetti'

interface ConfettiExplosionProps {
  trigger: boolean
}

export default function ConfettiExplosion({ trigger }: ConfettiExplosionProps) {
  useEffect(() => {
    if (trigger) {
      const duration = 3000
      const animationEnd = Date.now() + duration
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval: NodeJS.Timeout = setInterval(function() {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)

        // Heart shaped confetti
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ['#ff69b4', '#ff1493', '#ffd700', '#ff6347', '#da70d6'],
          shapes: ['circle'],
          scalar: randomInRange(0.4, 1)
        })

        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ['#ff69b4', '#ff1493', '#ffd700', '#ff6347', '#da70d6'],
          shapes: ['circle'],
          scalar: randomInRange(0.4, 1)
        })

        // Central burst
        confetti({
          ...defaults,
          particleCount: particleCount * 2,
          origin: { x: 0.5, y: 0.3 },
          colors: ['#ff69b4', '#ff1493', '#ffd700', '#ff6347', '#da70d6'],
          shapes: ['circle', 'star'],
          scalar: randomInRange(0.8, 1.5)
        })
      }, 250)

      return () => clearInterval(interval)
    }
  }, [trigger])

  return null
}