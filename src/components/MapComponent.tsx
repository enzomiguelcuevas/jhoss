'use client'

import { motion } from 'framer-motion'

interface MapComponentProps {
  location: string
}

export default function MapComponent({ location }: MapComponentProps) {
  // Create Google Maps URL for the location
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(location)}&output=embed`

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl"
    >
      <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
        📍 Donde la magia sucederá
      </h3>
      
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 mb-4">
        <p className="text-lg text-center text-gray-700 font-medium">
          {location}
        </p>
      </div>

      {/* Embedded Map */}
      <motion.div
        className="relative rounded-xl overflow-hidden shadow-lg"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        <iframe
          src={mapUrl}
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-xl"
        />
        
        {/* Map Overlay Effect */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-transparent via-transparent to-pink-100/20" />
      </motion.div>

      {/* Location Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center p-4 bg-pink-50 rounded-lg"
        >
          <span className="text-2xl mb-2 block">📅</span>
          <p className="text-sm text-gray-600">Viernes</p>
          <p className="font-semibold text-gray-800">14 de Febrero</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center p-4 bg-purple-50 rounded-lg"
        >
          <span className="text-2xl mb-2 block">⏰</span>
          <p className="text-sm text-gray-600">Hora</p>
          <p className="font-semibold text-gray-800">7:00 PM</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center p-4 bg-amber-50 rounded-lg"
        >
          <span className="text-2xl mb-2 block">✨</span>
          <p className="text-sm text-gray-600">Especial</p>
          <p className="font-semibold text-gray-800">Solo para nosotros</p>
        </motion.div>
      </motion.div>

      {/* Action Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-6 text-center"
      >
        <motion.a
          href={`https://maps.google.com/maps?q=${encodeURIComponent(location)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>🗺️</span>
          Ver en Google Maps
        </motion.a>
      </motion.div>
    </motion.div>
  )
}