"use client"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = ["About", "Projects", "Skills", "Certificates", "Contact"]

  const handleNavClick = (e, item) => {
    e.preventDefault()
    const targetElement = document.getElementById(item.toLowerCase())
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <header
      className="bg-gray-900/95 backdrop-blur-sm text-gray-300 py-3 md:py-4 px-4 md:px-6 
                       fixed w-full z-50 border-b border-blue-800/30 shadow-2xl shadow-blue-800/10"
    >
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-cyan-400 to-transparent animate-pulse"></div>

      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex-none">
          <a
            href="/"
            className="text-xl md:text-2xl font-bold text-blue-400 hover:text-blue-300 
                       transition-all duration-300 drop-shadow-lg"
            style={{
              /* Updated logo gradient colors from purple to blue */
              background: "linear-gradient(135deg, #3b82f6, #06b6d4, #1d4ed8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "#3b82f6", // Fallback color for better contrast
            }}
            onClick={(e) => handleNavClick(e, "home")}
          >
            🧠 Karthikeyen V
          </a>
        </div>

        <nav className="hidden md:flex space-x-8 flex-grow justify-center">
          {navItems.map((item) => (
            <a
              key={item}
              href={`/#${item.toLowerCase()}`}
              className="relative text-sm md:text-base hover:text-blue-400 transition-all duration-300 
                         group py-2 font-medium"
              onClick={(e) => handleNavClick(e, item)}
            >
              {item}
              <span
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 
                               group-hover:w-full transition-all duration-300"
              ></span>
            </a>
          ))}
        </nav>

        <div className="flex-none flex items-center space-x-4">
          <a
            href="/assets/Ramji-REsume.pdf"
            download="Ramji_Resume.pdf"
            className="group relative bg-gradient-to-r from-blue-800 via-cyan-800 to-blue-600 hover:from-blue-700 
                       hover:via-cyan-700 hover:to-blue-500 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full 
                       text-xs md:text-sm font-medium transition-all duration-300 transform 
                       hover:scale-105 shadow-lg shadow-blue-800/30 border border-blue-700/50"
          >
            <span className="relative z-10">Download CV</span>
            <div
              className="absolute inset-0 bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-500 rounded-full 
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            ></div>
          </a>

          <button
            className="md:hidden text-white ml-2 p-2 hover:bg-blue-800/30 rounded-lg 
                       transition-colors duration-300 border border-blue-800/30"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="md:hidden absolute top-full left-0 right-0 bg-gray-900/98 backdrop-blur-sm 
                        border-b border-blue-800/30 shadow-2xl shadow-blue-800/20"
        >
          <nav className="flex flex-col space-y-1 p-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`/#${item.toLowerCase()}`}
                className="text-sm hover:text-blue-400 transition-colors duration-300 py-3 px-2 
                           hover:bg-blue-800/20 rounded-lg font-medium"
                onClick={(e) => handleNavClick(e, item)}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
