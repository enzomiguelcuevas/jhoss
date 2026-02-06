'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Simulated romantic playlist - in real implementation, these would be actual audio files
  const playlist = [
    {
      title: "Perfect",
      artist: "Ed Sheeran",
      url: "/music/perfect.mp3"
    },
    {
      title: "Thinking Out Loud",
      artist: "Ed Sheeran", 
      url: "/music/thinking-out-loud.mp3"
    },
    {
      title: "All of Me",
      artist: "John Legend",
      url: "/music/all-of-me.mp3"
    }
  ]

  const [currentTrack, setCurrentTrack] = useState(0)

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        // In real implementation, this would play the actual audio
        console.log(`Playing: ${playlist[currentTrack].title}`)
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  return (
    <>
      {/* Hidden audio element */}
      <audio ref={audioRef} loop />

      {/* Music Player UI */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed top-4 right-4 z-50"
      >
        <AnimatePresence>
          <motion.div
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-4 min-w-[280px]"
            layout
          >
            {/* Player Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: isPlaying ? 360 : 0 }}
                  transition={{ duration: 3, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
                  className="w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center"
                >
                  <span className="text-white text-xs">♪</span>
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {playlist[currentTrack].title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {playlist[currentTrack].artist}
                  </p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              {/* Previous Track */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <span className="text-gray-600">⏮</span>
              </motion.button>

              {/* Play/Pause */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
                className="p-3 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-lg hover:shadow-xl transition-all"
              >
                <span className="text-lg">{isPlaying ? '⏸' : '▶'}</span>
              </motion.button>

              {/* Next Track */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentTrack((prev) => (prev + 1) % playlist.length)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <span className="text-gray-600">⏭</span>
              </motion.button>

              {/* Volume Control */}
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-gray-600 text-sm">🔊</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #ec4899 0%, #ec4899 ${volume * 100}%, #e5e7eb ${volume * 100}%, #e5e7eb 100%)`
                  }}
                />
              </div>
            </div>

            {/* Mini Visualizer */}
            <div className="mt-3 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-gradient-to-t from-pink-400 to-purple-400 rounded-full"
                  animate={{
                    height: isPlaying ? [8, 20, 12, 16, 8][i] : 4
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: isPlaying ? Infinity : 0,
                    delay: i * 0.1
                  }}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </>
  )
}