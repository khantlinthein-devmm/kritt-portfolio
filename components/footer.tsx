"use client"

import { ChefHat } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative py-12">
      <div className="absolute inset-0 bg-black"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="flex items-center justify-center space-x-3 mb-6">
          <div className="p-2 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl">
            <ChefHat className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-white">Hay Mann Oo • Kritt</span>
            <div className="text-sm text-gray-400">Chef & Culinary Artist</div>
          </div>
        </div>
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent mx-auto mb-6"></div>
        <p className="text-gray-400">
          © {new Date().getFullYear()} All rights reserved. Crafted with passion, precision, and culinary excellence.
        </p>
      </div>
    </footer>
  )
}
