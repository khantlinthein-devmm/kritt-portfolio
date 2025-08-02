"use client"

import { Button } from "@/components/ui/button"
import { Award, Star, Users } from "lucide-react"
import Image from "next/image"

interface HeroSectionProps {
  scrollY: number
  scrollToSection: (sectionId: string) => void
}

export function HeroSection({ scrollY, scrollToSection }: HeroSectionProps) {
  const stats = [
    { icon: Award, value: "4+", label: "Years", color: "text-orange-400" },
    { icon: Star, value: "500+", label: "Dishes", color: "text-pink-400" },
    { icon: Users, value: "1000+", label: "Happy Clients", color: "text-purple-400" },
  ]

  return (
    <section id="home" className="min-h-[70pc] flex items-center justify-center relative overflow-hidden ">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div
        className="container mx-auto px-6 text-center relative z-10"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        <div className="max-w-5xl mx-auto">
          {/* Profile Image with Modern Frame */}
          <div className="relative mb-12">
            <div className="w-80 h-80 mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-2 bg-slate-900 rounded-full"></div>
              <Image
                src="/images/profile.png"
                alt="Chef Hay Mann Oo"
                width={300}
                height={300}
                className="absolute inset-4 rounded-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-4">
                Hay Mann Oo
              </h1>
              <div className="flex items-center justify-center space-x-4 mb-6">
                <div className="h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent flex-1"></div>
                <p className="text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 font-semibold">
                  Chef • Kritt
                </p>
                <div className="h-px bg-gradient-to-r from-transparent via-pink-500 to-transparent flex-1"></div>
              </div>
            </div>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transforming culinary dreams into extraordinary experiences through innovative techniques, premium
              ingredients, and artistic presentation that tells a story on every plate.
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20">
                  <stat.icon className={`h-8 w-8 ${stat.color} mx-auto mb-2`} />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                onClick={() => scrollToSection("gallery")}
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-10 py-4 rounded-2xl text-lg font-semibold shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 transform hover:scale-105"
              >
                Explore My Creations
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                size="lg"
                className="border-2 border-white/30 text-black hover:bg-white/10 hover:text-white backdrop-blur-sm px-10 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Let's Connect
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
