'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="flex-1 w-full">
      <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Left Side - Agent Image with Modern Pattern */}
        <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-secondary to-background p-12">
          <div className="relative">
            {/* Decorative Frame - Contrast Blue */}
            <div className="absolute inset-0 border-2 border-[#002366]/20 transform rotate-3 rounded-lg" />
            <div className="absolute inset-0 border border-[#002366]/10 transform -rotate-2 rounded-lg ml-2 mt-2" />
            
            {/* Main Image Container */}
            <div
              className="relative bg-card rounded-3xl overflow-hidden 
                w-96 h-[520px] 
                shadow-[0_20px_60px_rgba(0,0,0,0.4)] 
                border border-white/10"
            >
              <Image
                src="/Stephen-omuria.jpg"
                alt="Luxury Real Estate Agent"
                fill
                className="object-cover scale-105 hover:scale-110 transition-transform duration-700"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
            </div>
            
            {/* Floating Accent - Contrast Blue */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 border-2 border-[#002366]/30 rounded-full" />
          </div>
        </div>

        {/* Right Side - Agent Info and CTAs */}
        <div className="flex flex-col justify-center items-start p-5 sm:p-6 md:p-12 lg:p-16">
          <div className="w-full md:max-w-md space-y-6 md:space-y-8">
            {/* Agent Name */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-primary mb-2 sm:mb-4 tracking-tight">
                <span className="text-balance">Stephen Omuria</span>
              </h1>
              {/* Tagline updated to a Bright Contrast Blue */}
              <p className="text-lg sm:text-xl font-semibold text-[#003399] tracking-wide uppercase">Luxury Real Estate Property Consultant</p>
            </div>

            {/* Professional Description */}
            <p className="text-foreground leading-relaxed text-base sm:text-lg font-light">
              With over 1+ years of expertise in Dubai's luxury property market, I specialize in Premium Residential, Commercial & Off-Plan Real Estate. Dedicated to delivering exceptional service and finding the perfect property that matches your vision.
            </p>

            {/* Social Icons - High Contrast Blue Hover */}
            <div className="flex justify-start gap-4 sm:gap-5">
              <Link
                href="https://www.instagram.com/stephenomuria?igsh=NHFwdDRvbDlnOXdt"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#002366]/20 flex items-center justify-center hover:bg-[#002366] hover:border-[#002366] hover:text-white transition-all duration-300 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
              </Link>
              <Link
                href="https://wa.me/971522817514"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#002366]/20 flex items-center justify-center hover:bg-[#002366] hover:border-[#002366] hover:text-white transition-all duration-300 group"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
              </Link>
              <Link
                href="mailto:stephen@deenpropertiesuae.com"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#002366]/20 flex items-center justify-center hover:bg-[#002366] hover:border-[#002366] hover:text-white transition-all duration-300 group"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
              </Link>
            </div>

            {/* CTA Buttons - High Contrast Palette */}
            <div className="flex flex-col gap-3 sm:gap-4 w-full pt-4">
              <button
                onClick={() => alert('Initiating call...')}
                className="w-full bg-[#002366] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-[#001540] hover:shadow-xl hover:shadow-[#002366]/30 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </button>
              <Link
                href="https://wa.me/971522817514"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full border-2 border-[#002366] text-[#002366] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-[#002366]/5 transition-all duration-300 hover:shadow-lg active:scale-95 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <MessageCircle className="w-5 h-5" />
                Contact WhatsApp
              </Link>
            </div>
          </div>

          {/* Mobile Image */}
          <div className="md:hidden w-full mt-10">
            <div
              className="relative bg-card rounded-3xl overflow-hidden 
                  w-full h-[420px] sm:h-[480px]
                  shadow-[0_16px_50px_rgba(0,0,0,0.35)]
                  border border-white/10"
            >
              <Image
                src="/Stephen-omuria.jpg"
                alt="Luxury Real Estate Agent"
                fill
                className="object-cover scale-105"
                priority
              />

              <div
                className="absolute inset-0 bg-gradient-to-t 
                    from-black/45 via-black/15 to-transparent"
              />

              {/* Mobile Luxury accent bar - Deep Navy */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[3px] 
                    bg-gradient-to-r from-[#002366] via-[#003399] to-[#002366]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}