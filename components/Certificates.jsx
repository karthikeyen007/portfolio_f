"use client"
import StarField from "./StarField"

const certificates = [
  {
    title: "Web Development Bootcamp",
    issuer: "Udemy",
    date: "July 2024",
    credential: "/assets/UdemyWeb.pdf",
    image: "/web-development-certificate.jpg",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Dec 2024",
    credential: "/assets/aws.pdf",
    image: "/aws-cloud-certificate.jpg",
  },
  {
    title: "MongoDB Certification",
    issuer: "MongoDB",
    date: "Jan 2025",
    credential: "/assets/MONGO.pdf",
    image: "/mongodb-database-certificate.jpg",
  },
  {
    title: "Coming Soon",
    issuer: "Future Certification",
    date: "2025",
    isPlaceholder: true,
  },
]

export default function Certificates() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-8 relative bg-black min-h-screen overflow-hidden">
      <StarField starCount={70} opacity={0.5} />

      <div className="absolute inset-0 bg-black"></div>

      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-blue-800/20"></div>
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-blue-800/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="container mx-auto relative max-w-7xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-white">
          <span
            className="text-blue-400 drop-shadow-lg"
            style={{
              background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "#3b82f6", // Fallback color
            }}
          >
            Certificates
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className={`group w-full max-w-sm transition-all duration-500 hover:scale-105 ${
                cert.isPlaceholder
                  ? "bg-gray-800/60 backdrop-blur-sm rounded-2xl shadow-2xl border border-dashed border-blue-800/50 opacity-75"
                  : "bg-gray-800/60 backdrop-blur-sm rounded-2xl shadow-2xl border border-blue-800/30 hover:border-blue-600/50 hover:shadow-blue-800/25"
              }`}
              style={{
                boxShadow: cert.isPlaceholder ? "0 0 20px rgba(59, 130, 246, 0.1)" : "0 0 30px rgba(59, 130, 246, 0.2)",
                animation: `glow-pulse ${2 + index * 0.3}s ease-in-out infinite alternate`,
              }}
            >
              {!cert.isPlaceholder ? (
                <div className="block h-full">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-transparent z-10"></div>
                    <img
                      src={cert.image || "/placeholder.svg"}
                      alt={cert.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 
                                 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6 flex flex-col justify-between h-48">
                    <div>
                      <h3
                        className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 
                                     transition-colors duration-300"
                      >
                        {cert.title}
                      </h3>
                      <p className="text-base text-blue-400 mb-2 font-medium">{cert.issuer}</p>
                      <p className="text-sm text-gray-400">{cert.date}</p>
                    </div>

                    <div className="mt-auto">
                      <a
                        href={cert.credential}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn relative block w-full bg-gradient-to-r from-blue-800 to-blue-600 
                                   text-white px-4 py-3 rounded-xl text-center text-sm font-semibold 
                                   hover:from-blue-700 hover:to-blue-500 transition-all duration-300 
                                   transform hover:scale-105 shadow-lg shadow-blue-800/30 
                                   border border-blue-700/50"
                      >
                        <span className="relative z-10">View Certificate</span>
                        <div
                          className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-500 
                                        rounded-xl opacity-0 group-hover/btn:opacity-100 
                                        transition-opacity duration-300"
                        ></div>
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl">
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-800/80 backdrop-blur-sm">
                      <div className="text-blue-400 text-5xl animate-pulse">🎓</div>
                    </div>
                  </div>

                  <div className="p-6 h-48 flex flex-col justify-center text-center">
                    <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                    <p className="text-base text-blue-400 mb-2 font-medium">{cert.issuer}</p>
                    <p className="text-sm text-gray-400 mb-4">{cert.date}</p>
                    <p className="text-blue-400 text-base italic animate-pulse">Coming Soon...</p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes glow-pulse {
          0% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.1); }
          100% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.3), 0 0 60px rgba(59, 130, 246, 0.1); }
        }
      `}</style>
    </section>
  )
}
