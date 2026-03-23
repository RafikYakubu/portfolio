import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaFigma } from 'react-icons/fa'
import { SiTailwindcss } from 'react-icons/si'

function Skills() {
  return (
    <section id="skills" className="py-20 px-8 bg-gray-900">
      <motion.h1
       className="text-2xl md:text-3xl font-bold text-white text-center mb-10"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true}}
        transition={{ duration: 0.8 }}
      >
        My Skills
      </motion.h1>

      {/* Design Skills */}
      <h2 className="text-xl font-bold text-blue-400 text-center mb-6">Design</h2>
       <div className="flex flex-wrap justify-center gap-6 md:gap-8 max-w-3xl mx-auto mb-10">
        <motion.div initial={{ filter: 'drop-shadow(0 0 0px orange)' }} whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 10px orange)' }} className="flex flex-col items-center gap-2 cursor-pointer">
          <FaHtml5 className="text-6xl text-orange-500" />
          <p className="text-white font-bold">HTML</p>
        </motion.div>
        <motion.div initial={{ filter: 'drop-shadow(0 0 0px blue)' }} whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 10px blue)' }} className="flex flex-col items-center gap-2 cursor-pointer">
          <FaCss3Alt className="text-6xl text-blue-500" />
          <p className="text-white font-bold">CSS</p>
        </motion.div>
        <motion.div initial={{ filter: 'drop-shadow(0 0 0px teal)' }} whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 10px teal)' }} className="flex flex-col items-center gap-2 cursor-pointer">
          <SiTailwindcss className="text-6xl text-teal-400" />
          <p className="text-white font-bold">Tailwind CSS</p>
        </motion.div>
      </div>

      {/* Development Skills */}
      <h2 className="text-xl font-bold text-blue-400 text-center mb-6">Development</h2>
      <div className="flex flex-wrap justify-center gap-8 max-w-3xl mx-auto">
        <motion.div initial={{ filter: 'drop-shadow(0 0 0px yellow)' }} whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 10px yellow)' }} className="flex flex-col items-center gap-2 cursor-pointer">
          <FaJs className="text-6xl text-yellow-400" />
          <p className="text-white font-bold">JavaScript</p>
        </motion.div>
        <motion.div initial={{ filter: 'drop-shadow(0 0 0px cyan)' }} whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 10px cyan)' }} className="flex flex-col items-center gap-2 cursor-pointer">
          <FaReact className="text-6xl text-cyan-400 animate-spin" style={{animationDuration: '3s'}} />
          <p className="text-white font-bold">React</p>
        </motion.div>
        <motion.div initial={{ filter: 'drop-shadow(0 0 0px white)' }} whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 10px white)' }} className="flex flex-col items-center gap-2 cursor-pointer">
          <FaGithub className="text-6xl text-white" />
          <p className="text-white font-bold">GitHub</p>
        </motion.div>
      </div>

    </section>
  )
}

export default Skills