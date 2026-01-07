"use client"

import { FaEnvelope, FaLinkedin, FaPaperPlane, FaMapMarkerAlt, FaPhone } from "react-icons/fa"
import { useEffect, useState, useCallback } from "react"
import StarField from "./StarField"

export default function ContactComponent() {
  const [displayText, setDisplayText] = useState("")
  const fullText = "Let's work together!"
  const [showCursor, setShowCursor] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [typingSpeed, setTypingSpeed] = useState(150)

  useEffect(() => {
    const typingInterval = setInterval(() => {
      if (!isDeleting) {
        setDisplayText(fullText.slice(0, displayText.length + 1))
        setTypingSpeed(200)

        if (displayText === fullText) {
          setIsDeleting(true)
          setTypingSpeed(150)
          setTimeout(() => {}, 3000)
        }
      } else {
        setDisplayText(fullText.slice(0, displayText.length - 1))

        if (displayText === "") {
          setIsDeleting(false)
          setLoopNum(loopNum + 1)
          setTypingSpeed(800)
        }
      }
    }, typingSpeed)

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 600)

    return () => {
      clearInterval(typingInterval)
      clearInterval(cursorInterval)
    }
  }, [displayText, isDeleting, loopNum, typingSpeed, fullText])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const contactData = {
      name: formData.get("user_name"),
      email: formData.get("user_email"),
      message: formData.get("message"),
    }

    try {
      const response = await fetch("http://localhost:3001/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contactData),
      })

      const result = await response.json()

      if (response.ok) {
        alert("Email sent successfully!")
        e.target.reset()
      } else {
        throw new Error(result.error || "Failed to send email")
      }
    } catch (error) {
      console.error("Email sending error:", error)
      alert("Failed to send email. Please try again later.")
    }
  }, [])

  return (
    <>
      <section
        id="contact"
        className="relative bg-black py-16 md:py-24 w-full min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-black"></div>

        <StarField starCount={60} opacity={0.6} />

        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-cyan-900/20 to-black"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-600/20 to-cyan-400/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-r from-cyan-500/15 to-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="hidden sm:flex fixed md:absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 flex-col gap-4 z-50 md:z-0">
          <a
            href="https://www.linkedin.com/in/karthikeyan-v-0714672b5/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-gray-900/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-all duration-300 border border-blue-800/30 hover:border-blue-500/50 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <FaLinkedin size={16} />
          </a>
        </div>

        <div className="container relative mx-auto px-6 md:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
              <span
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #06b6d4, #1d4ed8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "#3b82f6",
                }}
              >
                {displayText}
              </span>
              <span
                className={`${showCursor ? "opacity-100" : "opacity-0"} transition-opacity duration-100 text-blue-400`}
              >
                |
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
              Ready to bring your ideas to life? Let's create something amazing together.
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-8 rounded-full"></div>
          </div>

          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <FaEnvelope className="text-2xl" />,
                  title: "Email",
                  content: "karthikeyen2604@gmail.com",
                  description: "Send me an email anytime!",
                },
                {
                  icon: <FaMapMarkerAlt className="text-2xl" />,
                  title: "Location",
                  content: "Tamil Nadu, India",
                  description: "Available for remote work",
                },
                {
                  icon: <FaPhone className="text-2xl" />,
                  title: "Response Time",
                  content: "Within 24 hours",
                  description: "Quick and reliable communication",
                },
                {
                  icon: <FaPaperPlane className="text-2xl" />,
                  title: "Availability",
                  content: "Open to Work",
                  description: "Ready for new opportunities",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-blue-800/30 hover:border-blue-600/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10"
                >
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-white">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                      <p className="text-blue-400 font-medium">{item.content}</p>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-sm rounded-3xl p-8 border border-blue-800/30 hover:border-blue-600/50 transition-all duration-300">
                <div className="mb-8 text-center">
                  <h3 className="text-3xl font-bold text-white mb-2">Send a Message</h3>
                  <p className="text-gray-400">Fill out the form below and I'll get back to you soon.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="relative">
                      <input
                        type="text"
                        name="user_name"
                        required
                        placeholder="Your Name"
                        className="w-full bg-gray-800/50 text-white placeholder-gray-400 text-lg px-4 py-4 rounded-xl border border-blue-500/30 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      />
                    </div>
                    <div className="relative">
                      <input
                        type="email"
                        name="user_email"
                        required
                        placeholder="Your Email"
                        className="w-full bg-gray-800/50 text-white placeholder-gray-400 text-lg px-4 py-4 rounded-xl border border-blue-500/30 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <textarea
                      name="message"
                      required
                      placeholder="Tell me about your project..."
                      rows="6"
                      className="w-full bg-gray-800/50 text-white placeholder-gray-400 text-lg px-4 py-4 rounded-xl border border-blue-500/30 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none transition-all duration-300"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-lg px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 flex items-center justify-center space-x-2"
                  >
                    <FaPaperPlane />
                    <span>Send Message</span>
                  </button>
                </form>
              </div>
            </div>

            <div className="w-full">
              <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-sm rounded-2xl p-8 border border-blue-800/30 hover:border-blue-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
                <h3 className="text-3xl font-bold text-white mb-6 text-center flex items-center justify-center">
                  <FaMapMarkerAlt className="text-blue-400 mr-3" />
                  Find Me Here
                </h3>
                <div className="relative overflow-hidden rounded-2xl border-2 border-blue-700/40 shadow-2xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.3!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore%2C%20Tamil%20Nadu%2C%20India!5e0!3m2!1sen!2sus!4v1647834567890!5m2!1sen!2sus"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="filter brightness-90 contrast-110 saturate-110 hover:brightness-100 transition-all duration-300"
                  ></iframe>
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-blue-900/10 pointer-events-none"></div>
                  <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                    📍 Tamil Nadu, India
                  </div>
                </div>
                <p className="text-gray-300 text-center mt-6 text-lg font-medium">
                  Based in Tamil Nadu, India - Available for remote collaboration worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
