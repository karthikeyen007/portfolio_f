"use client"

import { useEffect, useState } from "react"
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa"
import StarField from "./StarField"

const projects = [
	{
		title: "ADVANCED MENTAL ASSISTANT SYSTEM",
		date: "October 2023",
		description: [
			"Developed an AI-powered mental health assistant using advanced NLP models",
			"Implemented secure user authentication and confidential session management",
			"Integrated machine learning algorithms for mental health assessment",
			"Built comprehensive chatbot interface with empathetic response generation",
		],
		image: "/vehicle-rental-system-dashboard.jpg",
		liveLink: "#",
		githubLink: "https://github.com/karthikeyen007/MedCare",
		technologies: ["Python", "NLP", "Machine Learning", "Flask"],
	},
	{
		title: "Weather API Integration",
		date: "July 2023",
		description: [
			"Built a weather application using Node.js and Open Weather API",
			"Implemented real-time weather data fetching and display",
			"Created responsive UI for multiple device compatibility",
			"Integrated error handling and loading states",
		],
		image: "/weather-app-interface.png",
		liveLink: "https://weather-api-in-react-js.vercel.app/",
		githubLink: "https://github.com/Ramjirv32/Weather-API-in-REACT-JS",
		technologies: ["React", "Node.js", "API", "Tailwind CSS"],
	},
	{
		title: "Smart Parking System",
		date: "April 2023 - July 2023",
		description: [
			"Led development of a full-stack parking system website",
			"Implemented real-time parking space tracking with IoT",
			"Designed booking and reservation management system",
			"Coordinated with team for seamless integration",
		],
		image: "/smart-parking-interface.png",
		liveLink: "https://parking-orcin-tau.vercel.app/",
		githubLink: "https://github.com/Ramjirv32/Smart-Parking-System",
		technologies: ["React", "Node.js", "IoT", "PostgreSQL"],
	},
	{
		title: "AI Image Generator",
		date: "September 2023",
		description: [
			"Developed AI-powered text-to-image generation system",
			"Integrated Hugging Face API for image processing",
			"Optimized response times and error handling",
			"Implemented secure API authentication",
		],
		image: "/ai-image-generator-interface.png",
		liveLink: "https://ai-image-generator-hugging-face.vercel.app/",
		githubLink: "https://github.com/Ramjirv32/AI-image-Generator-HUGGING-FACE",
		technologies: ["Node.js", "Hugging Face API", "React", "Express"],
	},
	{
		title: "AI-Integrated Application",
		date: "October 2023 - Present",
		description: [
			"Building advanced AI features and integrations",
			"Implementing modern UI/UX design principles",
			"Developing scalable backend architecture",
			"Optimizing performance and user experience",
		],
		image: "/ai-integrated-application-dashboard.jpg",
		liveLink: "https://ai-intergrated-application-qwuv.vercel.app/",
		githubLink: "https://github.com/Ramjirv32/AI-Intergrated-Application",
		technologies: ["React", "AI APIs", "Node.js", "PostgreSQL"],
	},
	{
		title: "AI Career Development Platform",
		date: "July 2023",
		description: [
			"Built AI-powered career guidance and job search assistance platform",
			"Implemented smart resume analysis with ATS optimization using PyPDF2 and python-docx",
			"Created interactive interview preparation with customized question generation",
			"Integrated Gemini API for real-time career advice and professional development",
		],
		image: "/weather-app-interface.png",
		liveLink: "#",
		githubLink: "https://github.com/karthikeyen007/job-serach",
		technologies: ["Python", "Flask", "Gemini API", "Bootstrap"],
	},
]

function Projects() {
	const [currentSlide, setCurrentSlide] = useState(0)
	const [isAutoPlaying, setIsAutoPlaying] = useState(true)

	useEffect(() => {
		if (!isAutoPlaying) return

		const interval = setInterval(() => {
			setCurrentSlide((prev) => (prev + 1) % projects.length)
		}, 4000) // Change slide every 4 seconds

		return () => clearInterval(interval)
	}, [isAutoPlaying])

	const goToSlide = (index) => {
		setCurrentSlide(index)
		setIsAutoPlaying(false)
		setTimeout(() => setIsAutoPlaying(true), 8000) // Resume auto-play after 8 seconds
	}

	return (
		<section
			id="projects"
			className="py-12 md:py-20 px-6 md:px-8 relative w-full bg-black min-h-screen overflow-hidden"
		>
			{/* Galaxy StarField Background */}
			<StarField starCount={60} opacity={0.7} />

			<div className="absolute inset-0 bg-black"></div>

			<div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-black to-blue-800/30"></div>
			<div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-800/40 rounded-full blur-3xl animate-pulse"></div>
			<div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
			<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-900/20 to-cyan-800/20 rounded-full blur-3xl animate-spin-slow"></div>

			<div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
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
						Experience & Projects
					</span>
				</h2>

				<div className="relative">
					{/* Main project display */}
					<div className="relative overflow-hidden rounded-3xl">
						<div
							className="flex transition-transform duration-1000 ease-in-out"
							style={{ transform: `translateX(-${currentSlide * 100}%)` }}
						>
							{projects.map((project, index) => (
								<div key={index} className="w-full flex-shrink-0">
									<div className="bg-gray-800/80 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-blue-800/40 hover:border-blue-500/70 transition-all duration-700 hover:shadow-2xl hover:shadow-blue-800/40 mx-4 hover:scale-[1.02] transform hover:bg-gray-800/90">
										<div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
											{/* Project Image */}
											<div className="relative group">
												<div className="absolute inset-0 bg-gradient-to-r from-blue-800/40 to-cyan-600/30 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
												<div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
												<img
													src={project.image || "/placeholder.svg"}
													alt={project.title}
													className="relative w-full h-64 md:h-80 object-cover rounded-2xl border border-blue-800/40 hover:border-blue-500/70 transition-all duration-500 hover:scale-110 transform"
													style={{ boxShadow: "0 0 50px rgba(59, 130, 246, 0.3)" }}
												/>
											</div>

											{/* Project Details */}
											<div className="space-y-6">
												<div>
													<h3
														className="text-2xl md:text-3xl font-bold text-white mb-3 text-blue-400"
														style={{
															background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
															WebkitBackgroundClip: "text",
															WebkitTextFillColor: "transparent",
															backgroundClip: "text",
															color: "#3b82f6", // Fallback color
														}}
													>
														{project.title}
													</h3>
													<p className="text-blue-400 font-medium text-lg">
														{project.date}
													</p>
												</div>

												<ul className="list-disc list-inside space-y-3 text-gray-300">
													{project.description.map((point, i) => (
														<li key={i} className="text-base md:text-lg leading-relaxed">
															{point}
														</li>
													))}
												</ul>

												<div className="flex flex-wrap gap-3">
													{project.technologies.map((tech, i) => (
														<span
															key={i}
															className="px-4 py-2 bg-blue-800/40 border border-blue-700/60 rounded-full text-blue-300 font-medium hover:bg-blue-700/60 hover:border-blue-500/80 transition-all duration-300 hover:scale-110 transform hover:shadow-lg hover:shadow-blue-600/30"
															style={{ boxShadow: "0 0 15px rgba(59, 130, 246, 0.2)" }}
														>
															{tech}
														</span>
													))}
												</div>

												<div className="flex space-x-6 pt-4">
													{project.liveLink && project.liveLink !== "#" && (
														<a
															href={project.liveLink}
															target="_blank"
															rel="noopener noreferrer"
															className="group flex items-center text-blue-400 hover:text-blue-200 transition-all duration-300 hover:scale-110 transform text-lg font-medium hover:drop-shadow-lg"
														>
															<FaExternalLinkAlt className="mr-3 group-hover:animate-bounce" />
															Live Demo
														</a>
													)}
													{project.githubLink && (
														<a
															href={project.githubLink}
															target="_blank"
															rel="noopener noreferrer"
															className="group flex items-center text-blue-400 hover:text-blue-200 transition-all duration-300 hover:scale-110 transform text-lg font-medium hover:drop-shadow-lg"
														>
															<FaGithub className="mr-3 group-hover:animate-bounce" />
															GitHub
														</a>
													)}
												</div>
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>

					<div className="flex items-center justify-center mt-8">
						<div className="flex space-x-3">
							{projects.map((_, index) => (
								<button
									key={index}
									onClick={() => goToSlide(index)}
									className={`w-4 h-4 rounded-full transition-all duration-300 hover:scale-125 ${
										index === currentSlide
											? "bg-blue-400 scale-125 shadow-lg shadow-blue-400/50"
											: "bg-blue-800/50 hover:bg-blue-600/70"
									}`}
								/>
							))}
						</div>
					</div>

					{/* Auto-play indicator */}
					<div className="flex justify-center mt-4">
						<div className="flex items-center space-x-2 text-blue-400 text-sm">
							<div
								className={`w-2 h-2 rounded-full ${
									isAutoPlaying
										? "bg-blue-400 animate-pulse shadow-lg shadow-blue-400/50"
										: "bg-gray-600"
								}`}
							></div>
							<span className="font-medium">
								{isAutoPlaying ? "Auto-sliding" : "Paused"}
							</span>
						</div>
					</div>
				</div>
			</div>

			<style jsx>{`
				@keyframes glow-pulse {
					0% {
						box-shadow: 0 0 20px rgba(59, 130, 246, 0.2);
					}
					100% {
						box-shadow: 0 0 40px rgba(59, 130, 246, 0.4),
							0 0 60px rgba(59, 130, 246, 0.2);
					}
				}
				@keyframes spin-slow {
					from {
						transform: rotate(0deg);
					}
					to {
						transform: rotate(360deg);
					}
				}
				.animate-spin-slow {
					animation: spin-slow 20s linear infinite;
				}
			`}</style>
		</section>
	)
}

export default Projects
