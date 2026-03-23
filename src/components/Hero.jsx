import coder from '../assets/coder.svg'
import { motion } from 'framer-motion'

function Hero() {
  return (
    <section id="home" className="min-h-screen bg-slate-800 flex items-center pt-16">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full px-8 md:px-20 gap-10">
        <div className="flex flex-col gap-6 max-w-lg text-center md:text-left">
          <motion.h1
            className="text-3xl md:text-5xl font-bold text-white font-elegant leading-tight"
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Hi, I'm Yakubu Rafik, A Web Developer and a Pharmacy Student
          </motion.h1>
          <motion.p
            className="text-gray-400"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            I'm a pharmacy student with a growing passion for frontend development. I combine my background in healthcare with skills in HTML, CSS, JavaScript, and React to build user-friendly and impactful digital solutions.
          </motion.p>
          <motion.a
            href="#projects"
            className="bg-blue-500 text-white px-6 py-3 rounded-lg w-fit cursor-pointer hover:bg-blue-600 hover:scale-110 transition duration-300 mx-auto md:mx-0"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            View My Work
          </motion.a>
        </div>
        <motion.img
          src={coder}
          alt="coder"
          className="w-64 md:w-96 h-64 md:h-96"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
      </div>
    </section>
  )
}

export default Hero