"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin, Download } from "lucide-react"

interface ContactSectionProps {
  downloadResume: () => void
}

export function ContactSection({ downloadResume }: ContactSectionProps) {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      info: "pror3453@gmail.com",
      gradient: "from-orange-500 to-pink-500",
    },
    { icon: Phone, title: "Phone", info: "(+66) 0840612471", gradient: "from-pink-500 to-purple-500" },
    {
      icon: MapPin,
      title: "Location",
      info: "Bangkok, Thailand",
      gradient: "from-purple-500 to-blue-500",
    },
  ]

  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-black"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-12">
            Let's Create Together
          </h2>
          <p className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto">
            Ready to elevate your culinary experience? Let's collaborate to bring your vision to life with exceptional
            flavors and artistic presentation.
          </p>

          {/* Modern Contact Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((contact, index) => (
              <Card
                key={index}
                className="backdrop-blur-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group hover:scale-105"
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div
                    className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r ${contact.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <contact.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{contact.title}</h3>
                  <p className="text-gray-300">{contact.info}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Modern Resume Download */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 via-pink-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>
            <div className="relative backdrop-blur-xl bg-gradient-to-r from-white/10 to-white/5 rounded-3xl p-12 border border-white/20">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                  <Download className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white">Download My Resume</h3>
                <p className="text-gray-300 text-lg">
                  Get comprehensive details about my culinary journey, achievements, and expertise in a beautifully
                  crafted resume.
                </p>
                <Button
                  onClick={downloadResume}
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-12 py-4 rounded-2xl text-lg font-semibold shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 transform hover:scale-105"
                >
                  <Download className="h-5 w-5 mr-3" />
                  Download Resume
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
