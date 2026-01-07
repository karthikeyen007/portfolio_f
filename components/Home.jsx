"use client"

import StarField from "./StarField"

export default function Home() {
  const scrollToContact = () => {
    const contactElement = document.getElementById("contact")
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Galaxy StarField Background */}
      <StarField starCount={50} opacity={0.6} />

      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-900/30 via-black to-blue-900/20"></div>

      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-16 w-full max-w-7xl mt-16 md:mt-20">
        <div className="relative flex-shrink-0">
          <div className="relative w-80 h-80 md:w-96 md:h-96 flex items-center justify-center">
            <div className="absolute inset-0 border border-blue-400/20 rounded-full"></div>

            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-400/15 to-blue-500/10 rounded-full blur-2xl"></div>

            <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
              <div
                className="w-full h-full rounded-full overflow-hidden border-2 border-blue-400/30 shadow-lg relative"
                style={{ boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)" }}
              >
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0qQWtXf64s1K2saw8s6wjtdzuB4mlA.png"
                  alt="AI Brain Neural Network"
                  className="w-full h-full object-cover"
                  style={{
                    filter: "brightness(1.1) contrast(1.1)",
                  }}
                />

                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={`brain-cell-${i}`}
                      className="absolute bg-white rounded-full opacity-60"
                      style={{
                        width: `${2 + Math.random() * 4}px`,
                        height: `${2 + Math.random() * 4}px`,
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                        animation: `brainCell ${8 + Math.random() * 12}s linear infinite`,
                        animationDelay: `${Math.random() * 8}s`,
                        boxShadow: "0 0 6px rgba(255,255,255,0.8)",
                      }}
                    />
                  ))}

                  {[...Array(20)].map((_, i) => (
                    <div
                      key={`neural-${i}`}
                      className="absolute bg-blue-200 rounded-full opacity-40"
                      style={{
                        width: `${1 + Math.random() * 2}px`,
                        height: `${1 + Math.random() * 2}px`,
                        left: `${15 + Math.random() * 70}%`,
                        top: `${15 + Math.random() * 70}%`,
                        animation: `neuralFlow ${6 + Math.random() * 8}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 6}s`,
                        boxShadow: "0 0 4px rgba(59, 130, 246, 0.6)",
                      }}
                    />
                  ))}
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/15 via-transparent to-transparent rounded-full"></div>
                <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-300/10 to-transparent rounded-l-full animate-pulse"></div>
              </div>

              <div className="absolute inset-0 pointer-events-none">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={`energy-${i}`}
                    className="absolute bg-blue-400 rounded-full animate-ping"
                    style={{
                      width: `${1 + Math.random() * 2}px`,
                      height: `${1 + Math.random() * 2}px`,
                      left: `${30 + Math.random() * 40}%`,
                      top: `${30 + Math.random() * 40}%`,
                      animationDelay: `${Math.random() * 4}s`,
                      animationDuration: `${3 + Math.random() * 3}s`,
                      opacity: 0.3 + Math.random() * 0.3,
                      boxShadow: "0 0 8px rgba(59, 130, 246, 0.5)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 text-center lg:text-left space-y-4 md:space-y-6 max-w-2xl">
          <span
            className="inline-block bg-gradient-to-r from-blue-800 to-cyan-600 text-white px-6 py-3 
                           rounded-full text-sm md:text-base mb-4 animate-bounce shadow-lg shadow-blue-800/30 
                           border border-blue-700/50"
          >
            Hey Karthikeyan here ✨
          </span>

          <h1
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-blue-400"
            style={{
              /* Updated heading gradient from purple to blue */
              background: "linear-gradient(135deg, #3b82f6, #06b6d4, #1d4ed8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "#3b82f6", // Fallback color for better contrast
            }}
          >
            Machine Learning Engineer
          </h1>

          <h2 className="text-lg md:text-2xl lg:text-3xl font-semibold mb-6 text-gray-200">
            I build{" "}
            <span
              className="font-bold text-blue-400"
              style={{
                /* Updated subheading gradient from purple to blue */
                background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "#3b82f6", // Fallback color
              }}
            >
              intelligent applications
            </span>
            .
          </h2>

          <p className="text-sm md:text-lg lg:text-xl mb-8 text-gray-300 leading-relaxed">
            I'm a Machine Learning Engineer with experience in AI and Cloud Technologies.
            <span className="text-blue-400 font-medium"> Check out my projects below.</span>
          </p>

          <button
            onClick={scrollToContact}
            className="group relative bg-gradient-to-r from-blue-800 via-cyan-700 to-blue-600 text-white px-8 py-4 
                       rounded-xl text-lg font-semibold shadow-2xl border border-blue-700/50 
                       transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 
                       focus:ring-blue-500/50 hover:shadow-blue-800/50"
            style={{
              boxShadow: "0 0 30px rgba(59, 130, 246, 0.3)",
            }}
          >
            <span className="relative z-10">Let's Connect</span>
            <div
              className="absolute inset-0 bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-500 rounded-xl opacity-0 
                            group-hover:opacity-100 transition-opacity duration-300"
            ></div>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes brainCell {
          0% { transform: translate(0, 0) scale(0.8); opacity: 0.6; }
          25% { transform: translate(10px, -15px) scale(1.2); opacity: 0.8; }
          50% { transform: translate(-8px, 12px) scale(0.9); opacity: 0.4; }
          75% { transform: translate(15px, 8px) scale(1.1); opacity: 0.7; }
          100% { transform: translate(0, 0) scale(0.8); opacity: 0.6; }
        }
        
        @keyframes neuralFlow {
          0% { transform: translateY(0) scale(1); opacity: 0.4; }
          50% { transform: translateY(-20px) scale(1.3); opacity: 0.8; }
          100% { transform: translateY(0) scale(1); opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}
