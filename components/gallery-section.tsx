"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export function GallerySection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Generate array of food images
  const foodImages = Array.from({ length: 29 }, (_, i) => ({
    src: `/images/gallery/image${i + 1}.png`,
    alt: `Gourmet dish ${i + 1}`,
    title: `Signature Creation ${i + 1}`,
    // category: ["Appetizer", "Main Course", "Dessert", "Fusion"][i % 4],
  }))

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % foodImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + foodImages.length) % foodImages.length)
  }

  return (
    <section id="gallery" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6">
            Culinary Gallery
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Each creation is a masterpiece that combines artistry, flavor, and innovation to create unforgettable dining
            experiences.
          </p>
        </div>

        {/* Modern Image Slider */}
        <div className="max-w-5xl mx-auto">
          <div className="relative group">
            {/* Main Image Container */}
            <div className="relative overflow-hidden rounded-3xl">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/30 to-pink-500/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <div className="relative aspect-[16/10] bg-slate-800 rounded-3xl overflow-hidden">
                <Image
                  src={foodImages[currentImageIndex].src || "/placeholder.svg"}
                  alt={foodImages[currentImageIndex].alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Modern Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className="absolute left-6 top-1/2 transform -translate-y-1/2 backdrop-blur-xl bg-white/10 hover:bg-white/20 rounded-full p-4 border border-white/20 transition-all duration-300 hover:scale-110"
                >
                  <ChevronLeft className="h-6 w-6 text-white" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-6 top-1/2 transform -translate-y-1/2 backdrop-blur-xl bg-white/10 hover:bg-white/20 rounded-full p-4 border border-white/20 transition-all duration-300 hover:scale-110"
                >
                  <ChevronRight className="h-6 w-6 text-white" />
                </button>

                {/* Modern Image Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 backdrop-blur-xl bg-gradient-to-t from-black/50 to-transparent p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{foodImages[currentImageIndex].title}</h3>
                      {/* <Badge className="bg-gradient-to-r from-orange-500 to-pink-500 text-white border-0">
                        {foodImages[currentImageIndex].category}
                      </Badge> */}
                    </div>
                    <div className="text-white/80 text-lg font-medium">
                      {currentImageIndex + 1} / {foodImages.length}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modern Progress Bar */}
            <div className="mt-8 w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-orange-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentImageIndex + 1) / foodImages.length) * 100}%` }}
              ></div>
            </div>

            {/* Thumbnail Grid */}
            <div className="mt-12 grid grid-cols-6 md:grid-cols-10 gap-4">
              {foodImages.slice(0, 10).map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    currentImageIndex === index
                      ? "border-orange-500 scale-110 shadow-lg shadow-orange-500/25"
                      : "border-white/20 hover:border-white/40 hover:scale-105"
                  }`}
                >
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
