import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-gray-900 px-8 py-4 fixed top-0 left-0 z-50 w-full shadow-lg">
      <div className="flex justify-between items-center">
        <h1 className="text-blue-400 text-xl font-bold">Yakubu Rafik</h1>

        {/* Hamburger icon - only on mobile */}
        <div className="md:hidden cursor-pointer text-white text-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

    
        <ul className="hidden md:flex gap-6 list-none">
          <li className="text-white"><a href="#home" className="hover:text-blue-400 cursor-pointer transition duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full">Home</a></li>
          <li className="text-white"><a href="#projects" className="hover:text-blue-400 cursor-pointer transition duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full">Projects</a></li>
          <li className="text-white"><a href="#skills" className="hover:text-blue-400 cursor-pointer transition duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full">Skills</a></li>
          <li className="text-white"><a href="#contact" className="hover:text-blue-400 cursor-pointer transition duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full">Contact</a></li>
        </ul>
      </div>

     
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 list-none mt-4 pb-4">
          <li><a href="#home" onClick={() => setIsOpen(false)} className="text-white hover:text-blue-400 transition duration-300">Home</a></li>
          <li><a href="#projects" onClick={() => setIsOpen(false)} className="text-white hover:text-blue-400 transition duration-300">Projects</a></li>
          <li><a href="#skills" onClick={() => setIsOpen(false)} className="text-white hover:text-blue-400 transition duration-300">Skills</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)} className="text-white hover:text-blue-400 transition duration-300">Contact</a></li>
        </ul>
      )}
    </nav>
  )
}

export default Navbar