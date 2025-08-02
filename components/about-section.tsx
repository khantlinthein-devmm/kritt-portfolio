"use client"

import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export function AboutSection() {
  const skills = [
    { label: "Asian Fusion", level: 95 },
    { label: "Molecular Gastronomy", level: 88 },
    { label: "Pastry Arts", level: 92 },
    { label: "Menu Development", level: 96 },
  ]

  const badges = ["Michelin Trained", "James Beard Nominee", "Culinary Institute Graduate", "TV Chef"]

  return (
    <section id="about" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-pink-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 to-pink-500/20 rounded-3xl blur-2xl"></div>
              <Image
                src="/images/profile.png"
                alt="Chef Hay Mann Oo cooking"
                width={500}
                height={600}
                className="relative rounded-3xl shadow-2xl"
              />
            </div>

            <div className="space-y-8">
              <div className="space-y-6">
                <p className="text-xl text-gray-300 leading-relaxed">
                  Passionate and highly skilled Chef with extensive experience in modern culinary techniques and creative food presentation. Adept at preparing fusion and contemporary Western cuisine with a strong focus on detail, flavor balance, and aesthetic appeal. 
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Demonstrates excellent kitchen leadership, time management, and a deep commitment to delivering exceptional dining experiences. Proven ability to work efficiently under pressure while maintaining high standards of hygiene and organization. Seeking to contribute culinary expertise and innovation to a dynamic kitchen team.
                </p>
              </div>

              {/* Modern Skills Grid */}
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div key={index} className="backdrop-blur-xl bg-white/5 rounded-2xl p-6 border border-white/10">
                    <div className="text-white font-semibold mb-3">{skill.label}</div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-orange-500 to-pink-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <div className="text-sm text-gray-400 mt-2">{skill.level}%</div>
                  </div>
                ))}
              </div>

              {/* Modern Badges */}
              <div className="flex flex-wrap gap-3">
                {badges.map((badge, index) => (
                  <Badge
                    key={index}
                    className="bg-gradient-to-r from-orange-500/20 to-pink-500/20 text-white border border-orange-500/30 px-4 py-2 rounded-full"
                  >
                    {badge}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
