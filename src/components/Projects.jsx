import { motion } from 'framer-motion'

function Projects() {
  return (
    <section id="projects" className="py-20 px-8 bg-gray-950">
      <motion.h2
        className="text-3xl font-bold text-white text-center mb-10"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true}}
        transition={{ duration: 0.8 }}
      >
        My Projects
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <motion.div
          className="bg-gray-900 p-6 rounded-lg hover:-translate-y-2 hover:border hover:border-blue-400 transition duration-300 cursor-pointer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-white text-xl font-bold mb-2">Health Triage</h3>
          <p className="text-gray-400 mb-4">A web application that assesses patient symptoms and prioritizes care based on urgency, helping ensure faster and more efficient medical decision-making.</p>
          <a className="text-blue-400 hover:underline cursor-pointer" href="#">Raphiki triage</a>
        </motion.div>

        <motion.div
          className="bg-gray-900 p-6 rounded-lg hover:-translate-y-2 hover:border hover:border-blue-400 transition duration-300 cursor-pointer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-white text-xl font-bold mb-2">Performance Tracker</h3>
          <p className="text-gray-400 mb-4">Daily Performance is a modern web app that helps users track and improve productivity through real-time insights, promoting consistency, efficiency, and goal achievement.</p>
          <a className="text-blue-400 hover:underline cursor-pointer" href="#">Performance tracker</a>
        </motion.div>

        <motion.div
          className="bg-gray-900 p-6 rounded-lg hover:-translate-y-2 hover:border hover:border-blue-400 transition duration-300 cursor-pointer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-white text-xl font-bold mb-2">MD HTML</h3>
          <p className="text-gray-400 mb-4">MD HTML is a web application that converts Markdown syntax into structured HTML in real time, allowing users to write, preview, and format content efficiently for the web.</p>
          <a className="text-blue-400 hover:underline cursor-pointer" href="#">MD HTML</a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects