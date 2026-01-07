"use client"
import { FaHtml5, FaJsSquare, FaNode, FaCloud, FaJava, FaPython, FaDocker, FaAws, FaGitAlt } from "react-icons/fa"
import {
  SiPostgresql,
  SiTailwindcss,
  SiTensorflow,
  SiPytorch,
  SiKubernetes,
  SiJenkins,
  SiMongodb,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiJupyter,
  SiGooglecloud,
} from "react-icons/si"
import { useState, useEffect } from "react"
import StarField from "./StarField"

function Skills() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const skills = [
    // Web Development
    {
      name: "HTML",
      icon: <FaHtml5 className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "JavaScript",
      icon: <FaJsSquare className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Node.js",
      icon: <FaNode className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    // Programming Languages
    {
      name: "Python",
      icon: <FaPython className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Java",
      icon: <FaJava className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    // Machine Learning & Data Science
    {
      name: "TensorFlow",
      icon: <SiTensorflow className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "PyTorch",
      icon: <SiPytorch className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Scikit-Learn",
      icon: <SiScikitlearn className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Pandas",
      icon: <SiPandas className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "NumPy",
      icon: <SiNumpy className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Jupyter",
      icon: <SiJupyter className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    // Cloud Platforms
    {
      name: "AWS",
      icon: <FaAws className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Google Cloud",
      icon: <SiGooglecloud className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Azure",
      icon: <FaCloud className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    // DevOps & CI/CD
    {
      name: "Docker",
      icon: <FaDocker className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Kubernetes",
      icon: <SiKubernetes className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Jenkins",
      icon: <SiJenkins className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "Git",
      icon: <FaGitAlt className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    // Databases
    {
      name: "PostgreSQL",
      icon: <SiPostgresql className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
    {
      name: "MongoDB",
      icon: <SiMongodb className="text-blue-400 hover:text-blue-300 transition-colors duration-300" size={20} />,
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % Math.ceil(skills.length / 5))
    }, 3000)

    return () => clearInterval(interval)
  }, [skills.length])

  const getVisibleSkills = () => {
    const startIndex = currentIndex * 5
    return skills.slice(startIndex, startIndex + 5)
  }

  return (
    <section id="skills" className="w-full py-12 md:py-20 px-6 md:px-8 bg-black relative overflow-hidden">
      <StarField starCount={80} opacity={0.7} />

      <div className="absolute inset-0 bg-black"></div>

      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-black to-blue-800/30"></div>
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-800/40 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-900/20 to-cyan-800/20 rounded-full blur-3xl animate-spin-slow"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-white">
          <span
            className="text-blue-400 drop-shadow-2xl hover:drop-shadow-blue-500/50 transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #3b82f6, #1d4ed8, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "#3b82f6",
            }}
          >
            My Skills
          </span>
        </h2>

        <div className="relative h-32 md:h-40 overflow-hidden">
          <div
            className="flex transition-transform duration-1200 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {Array.from({ length: Math.ceil(skills.length / 5) }).map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-5 gap-4 md:gap-6">
                  {skills.slice(slideIndex * 5, slideIndex * 5 + 5).map((skill, index) => (
                    <div
                      key={slideIndex * 5 + index}
                      className="group relative bg-gray-800/60 backdrop-blur-md border border-blue-800/40 rounded-xl p-4 md:p-6 
                                 hover:bg-gray-800/80 hover:border-blue-500/70 transition-all duration-500 
                                 hover:shadow-xl hover:shadow-blue-800/40 hover:scale-110 transform"
                      style={{
                        boxShadow: "0 0 25px rgba(59, 130, 246, 0.15)",
                        animation: `glow-pulse ${2 + index * 0.2}s ease-in-out infinite alternate`,
                      }}
                    >
                      <div
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-800/30 to-blue-600/30 opacity-0 
                                      group-hover:opacity-100 transition-opacity duration-500 blur-sm"
                      ></div>
                      <div
                        className="absolute -inset-1 rounded-xl bg-gradient-to-r from-blue-600/20 to-cyan-500/20 opacity-0 
                                      group-hover:opacity-100 transition-opacity duration-300 blur-lg"
                      ></div>

                      <div className="relative flex flex-col items-center space-y-3 text-center">
                        <div
                          className="transform group-hover:scale-125 transition-transform duration-500 
                                        drop-shadow-lg group-hover:drop-shadow-blue-500/70"
                        >
                          {skill.icon}
                        </div>
                        <span
                          className="text-white text-sm md:text-base font-medium group-hover:text-blue-200 
                                     transition-colors duration-300 group-hover:font-semibold"
                        >
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <div className="flex items-center space-x-2 text-blue-400 text-sm">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-lg shadow-blue-400/50"></div>
            <span className="font-medium">Auto-sliding</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes glow-pulse {
          0% { box-shadow: 0 0 25px rgba(59, 130, 246, 0.15); }
          100% { box-shadow: 0 0 35px rgba(59, 130, 246, 0.25), 0 0 50px rgba(59, 130, 246, 0.15); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
      `}</style>
    </section>
  )
}

export default Skills
