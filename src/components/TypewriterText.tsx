'use client'

import { useState, useEffect } from 'react'

interface TypewriterTextProps {
  text: string
  className?: string
  speed?: number
}

export default function TypewriterText({ text, className = "", speed = 50 }: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, speed)

      return () => clearTimeout(timeout)
    }
  }, [currentIndex, text, speed])

  return (
    <div className={className}>
      {displayText.split('\n').map((line, index) => (
        <p key={index} className="mb-4">
          {line}
          {currentIndex === text.length && index === text.split('\n').length - 1 && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.5 }}
              className="inline-block w-0.5 h-5 bg-gray-800 ml-1"
            />
          )}
        </p>
      ))}
      {currentIndex < text.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.5 }}
          className="inline-block w-0.5 h-5 bg-gray-800 ml-1"
        />
      )}
    </div>
  )
}