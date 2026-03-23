import { motion } from 'framer-motion'
import { FaGithub, FaFacebook, FaInstagram, FaEnvelope, FaTwitter, FaWhatsapp } from 'react-icons/fa'
import { AiFillLinkedin } from 'react-icons/ai'

function Contact() {
  return (
    <section id="contact" className="py-20 px-8 bg-gray-800">
      <motion.h1
        className="text-2xl md:text-3xl font-bold text-white text-center mb-10"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Contact Me
      </motion.h1>
      <div className="flex flex-col items-center gap-8">
       
       <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          <motion.a href="mailto:Rafikyakubu021@gmail.com" whileHover={{ scale: 1.2 }}>
            <FaEnvelope className="text-4xl md:text-5xl text-red-500 cursor-pointer" />
          </motion.a>
          <motion.a href="https://github.com/RafikYakubu" target="_blank" whileHover={{ scale: 1.2 }}>
            <FaGithub className="text-4xl md:text-5xl text-white cursor-pointer" />
          </motion.a>
          <motion.a href="https://facebook.com/RaphikYakubu" target="_blank" whileHover={{ scale: 1.2 }}>
            <FaFacebook className="text-4xl md:text-5xl text-blue-500 cursor-pointer" />
          </motion.a>
          <motion.a href="https://instagram.com/raphik_yakubu" target="_blank" whileHover={{ scale: 1.2 }}>
            <FaInstagram className="text-4xl md:text-5xl text-pink-500 cursor-pointer" />
          </motion.a>
          <motion.a href="https://wa.me/233592195988" target="_blank" whileHover={{ scale: 1.2 }}>
            <FaWhatsapp className="text-4xl md:text-5xl text-green-500 cursor-pointer" />
          </motion.a>
          <motion.a href="https://linkedin.com/in/rafikyakubu" target="_blank" whileHover={{ scale: 1.2 }}>
            <AiFillLinkedin className="text-4xl md:text-5xl text-blue-600 cursor-pointer" />
          </motion.a>
        </div>
      </div>
    </section>
  )
}

export default Contact