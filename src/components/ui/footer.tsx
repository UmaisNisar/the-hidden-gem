"use client"

import { motion } from "framer-motion"
import { Instagram, Youtube, Camera, Facebook, X } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <motion.div 
          whileHover={{ scale: 1.05 }} 
          className="flex items-center gap-2 text-white font-bold tracking-wide text-xl"
        >
          <Camera className="w-6 h-6 text-white" />
          the hidden gem
        </motion.div>

        {/* Links with animated underline */}
        <div className="flex gap-6 text-sm">
          {[
            { label: "home", href: "#hero" },
            { label: "work", href: "#work" },
            { label: "about", href: "#about" },
            { label: "contact", href: "#contact" },
          ].map((item) => (
            <Link 
              key={item.href} 
              href={item.href} 
              className="relative group transition"
            >
              <span className="text-gray-400 group-hover:text-white transition">{item.label}</span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Socials with brand colors on hover */}
        <div className="flex gap-4">
          <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <Instagram className="w-5 h-5 text-gray-400 hover:text-pink-500 transition-colors duration-300" />
          </Link>
          <Link href="https://youtube.com" target="_blank" rel="noopener noreferrer">
            <Youtube className="w-5 h-5 text-gray-400 hover:text-red-600 transition-colors duration-300" />
          </Link>
          <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <Facebook className="w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors duration-300" />
          </Link>
          <Link href="https://x.com" target="_blank" rel="noopener noreferrer">
            <X className="w-5 h-5 text-gray-400 hover:text-gray-600 transition-colors duration-300" />
          </Link>
        </div>
      </div>

      {/* Copyright + vibe line */}
      <div className="text-center py-6 text-sm text-gray-400">
        <p>© {new Date().getFullYear()} the hidden gem · all rights reserved</p>
        <p className="mt-2 text-xs text-gray-500">
          made with ❤️ by the hidden gem team — capturing vibes on & off the field
        </p>
      </div>
    </footer>
  )
}
