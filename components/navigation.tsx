"use client"

import { useState } from "react"
import { ChefHat, Menu, X } from "lucide-react"

interface NavigationProps {
  scrollToSection: (sectionId: string) => void
}

export function Navigation({ scrollToSection }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = ["home", "about", "gallery", "contact"]

  const handleNavClick = (section: string) => {
    scrollToSection(section)
    setIsMenuOpen(false)
  }

  return (
    <header className="fixed top-0 w-full z-50">
      <div className="backdrop-blur-xl bg-white/10 border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl">
                <ChefHat className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">Hay Mann Oo (Kritt)</span>
                <div className="text-xs text-gray-300">Chef Portfolio</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navItems.map((section) => (
                <button
                  key={section}
                  onClick={() => handleNavClick(section)}
                  className="text-gray-300 hover:text-white transition-all duration-300 capitalize relative group"
                >
                  {section}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4">
              <div className="flex flex-col space-y-4">
                {navItems.map((section) => (
                  <button
                    key={section}
                    onClick={() => handleNavClick(section)}
                    className="text-left text-gray-300 hover:text-white transition-colors capitalize"
                  >
                    {section}
                  </button>
                ))}
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
