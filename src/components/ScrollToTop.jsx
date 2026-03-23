import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaArrowUp } from 'react-icons/fa'

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    })
  }, [])

  return (
    visible && (
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-blue-500 text-white p-4 rounded-full cursor-pointer shadow-lg z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.2 }}
      >
        <FaArrowUp />
      </motion.button>
    )
  )
}

export default ScrollToTop