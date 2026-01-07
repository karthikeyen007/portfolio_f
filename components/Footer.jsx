"use client"
import { Linkedin, Facebook, Twitter, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="flex space-x-4 mb-4 md:mb-0">
          <a href="https://www.linkedin.com/in/karthikeyan-v-0714672b5/" target="_blank" rel="noopener noreferrer">
            <Linkedin
              size={24}
              className="text-gray-400 hover:text-blue-400 cursor-pointer transition-colors duration-300"
            />
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
            <Facebook
              size={24}
              className="text-gray-400 hover:text-blue-400 cursor-pointer transition-colors duration-300"
            />
          </a>
          <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
            <Twitter
              size={24}
              className="text-gray-400 hover:text-blue-400 cursor-pointer transition-colors duration-300"
            />
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
            <Youtube
              size={24}
              className="text-gray-400 hover:text-blue-400 cursor-pointer transition-colors duration-300"
            />
          </a>
        </div>
        <div className="text-gray-400 text-sm">© 2024 Karthikeyan V. All rights reserved.</div>
      </div>
    </footer>
  )
}
