"use client"

import { useState, useEffect } from "react"
import StarField from "./StarField"

export default function About() {
  const [currentExperience, setCurrentExperience] = useState(0)

  const experiences = [
    {
      title: "ML Engineer Intern",
      company: "Tech Innovations Lab",
      period: "2024 - Present",
      description:
        "Developing advanced machine learning models and implementing AI solutions for real-world applications.",
      skills: ["Python", "TensorFlow", "PyTorch", "Computer Vision"],
    },
    {
      title: "Full Stack Developer",
      company: "Freelance Projects",
      period: "2023 - 2024",
      description: "Built responsive web applications using modern frameworks and integrated AI capabilities.",
      skills: ["React", "Node.js", "MongoDB", "AI Integration"],
    },
    {
      title: "AI Research Assistant",
      company: "KPRIET Research Lab",
      period: "2023 - Present",
      description: "Conducting research on generative AI and LLM optimization for educational applications.",
      skills: ["Research", "LLMs", "Generative AI", "Data Analysis"],
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentExperience((prev) => (prev + 1) % experiences.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [experiences.length])

  return (
    <section id="about" className="bg-black py-12 md:py-20 px-6 md:px-8 relative w-full overflow-hidden">
      {/* Galaxy StarField Background */}
      <StarField starCount={60} opacity={0.7} />

      <div className="absolute inset-0 bg-black"></div>

      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-cyan-900/15 via-black to-blue-800/30"></div>
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-800/40 to-cyan-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-gradient-to-r from-cyan-600/30 to-blue-600/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-900/20 to-cyan-800/20 rounded-full blur-3xl animate-spin-slow"></div>

      <div className="container mx-auto relative z-10 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span
              className="text-blue-400 drop-shadow-lg"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #06b6d4, #1d4ed8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "#3b82f6",
              }}
            >
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left side - Text Content */}
          <div className="space-y-6">
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-cyan-400 rounded-full"></div>
              <div className="pl-8">
                <h3 className="text-3xl font-bold text-white mb-4">
                  Hi, I'm <span className="text-blue-400">Karthikeyan V</span>
                </h3>
                <p className="text-xl text-blue-400 mb-6">ML Engineer & Cloud Enthusiast</p>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  II CSE B student at KPRIET with a passion for creating innovative AI solutions and learning
                  cutting-edge technologies.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  Specialized in{" "}
                  <span className="text-blue-400 font-semibold">
                    Machine Learning, Generative AI, and LLM development
                  </span>{" "}
                  with full-stack capabilities.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Always exploring the latest AI research and contributing to open-source projects. Ready for
                  collaboration in{" "}
                  <span className="text-cyan-400 font-semibold">artificial intelligence and automation</span>.
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Image with effects */}
          <div className="relative">
            <div className="relative group">
              <div className="absolute -top-8 -left-8 w-20 h-20 bg-gradient-to-br from-blue-500/30 to-cyan-400/30 rounded-lg rotate-12 animate-bounce hover:animate-pulse"></div>
              <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-gradient-to-br from-cyan-500/30 to-blue-400/30 rounded-full animate-pulse hover:animate-bounce"></div>
              <div className="absolute top-1/2 -right-12 w-12 h-12 bg-gradient-to-br from-blue-400/40 to-cyan-300/40 rounded-lg rotate-45 animate-spin-slow hover:animate-spin"></div>
              <div className="absolute top-1/4 -left-6 w-8 h-8 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full animate-pulse delay-500"></div>

              {/* Main image container */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900/40 to-cyan-900/30 p-1 hover:p-0 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <img
                  src="/developer-workspace.png"
                  alt="Development Setup"
                  className="relative w-full rounded-3xl shadow-2xl border border-blue-800/40 hover:border-blue-500/70 transition-all duration-500 hover:scale-110 transform"
                  style={{
                    boxShadow: "0 0 60px rgba(59, 130, 246, 0.3)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-white mb-4 hover:text-blue-300 transition-colors duration-300">
              Experience
            </h3>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full hover:w-24 transition-all duration-300"></div>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Experience Card */}
            <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/70 backdrop-blur-md rounded-2xl p-8 border border-blue-800/40 hover:border-blue-500/70 transition-all duration-700 min-h-[300px] hover:shadow-2xl hover:shadow-blue-800/40 hover:scale-[1.02] transform">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    <div className="w-4 h-4 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
                    <span className="text-blue-400 font-semibold text-lg">{experiences[currentExperience].period}</span>
                  </div>
                  <h4 className="text-3xl font-bold text-white mb-2 hover:text-blue-300 transition-colors duration-300">
                    {experiences[currentExperience].title}
                  </h4>
                  <p className="text-cyan-400 text-xl mb-4 font-medium">{experiences[currentExperience].company}</p>
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    {experiences[currentExperience].description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {experiences[currentExperience].skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-blue-900/40 text-blue-300 rounded-full text-sm border border-blue-700/40 hover:bg-blue-800/60 hover:border-blue-500/70 transition-all duration-300 hover:scale-110 transform hover:shadow-lg hover:shadow-blue-600/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-8">
              <div className="flex items-center space-x-2 text-blue-400 text-sm">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-lg shadow-blue-400/50"></div>
                <span className="font-medium">Auto-sliding</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
      `}</style>
    </section>
  )
}
