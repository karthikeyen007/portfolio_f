"use client"

import { useEffect, memo, useRef } from "react"

// Reusable StarField component for galaxy night sky background
const StarField = memo(({ starCount = null, opacity = 0.4 }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    let animationFrameId
    let stars = []

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars() // Reinitialize stars when canvas is resized
    }

    // Create stars
    const initStars = () => {
      stars = []
      const defaultStarCount = window.innerWidth < 768 ? 15 : 30
      const finalStarCount = starCount || defaultStarCount

      for (let i = 0; i < finalStarCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 0.8 + 0.1,
          opacity: Math.random() * 0.3 + 0.2,
          pulseSpeed: Math.random() * 0.003 + 0.002,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }

    // Animation loop with throttling for better performance
    let lastTime = 0
    const targetFPS = 30
    const frameInterval = 1000 / targetFPS

    const animate = (currentTime) => {
      if (currentTime - lastTime >= frameInterval) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Draw stars with GPU acceleration
        ctx.globalCompositeOperation = "lighter"

        stars.forEach((star) => {
          // Update pulse less frequently
          star.phase += star.pulseSpeed * 0.5
          const pulse = Math.sin(star.phase) * 0.2 + 0.8

          // Draw star
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * pulse * opacity})`
          ctx.fill()
        })

        lastTime = currentTime
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    // Initialize
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)
    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [starCount, opacity])

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" style={{ pointerEvents: "none" }} />
})

export default StarField
