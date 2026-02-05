'use client'

export function Footer() {
  return (
    <footer className="w-full bg-secondary border-t border-primary/20 py-6 sm:py-8">
      <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
          {/* Left Side - Agent Info */}
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif text-base sm:text-lg font-semibold text-primary tracking-tight">Stephen Omuria</h3>
            <p className="text-xs sm:text-sm text-muted-foreground font-light">Premium Real Estate Property Consultant</p>
          </div>

          {/* Center - Company Name */}
          <div className="text-center md:text-center space-y-1">
            <a
              href="https://deenpropertiesuae.com/"
              className="text-primary hover:text-primary/80 transition-colors text-xs sm:text-sm font-medium block break-all"
            >
              D E E N Properties
            </a>
            
          <a href="tel:+971508858144" className="w-full">
            <p className="text-xs sm:text-sm text-[oklch(0.48_0_0)] font-light">+971 50 885 8144</p>
            </a>
          </div>

          {/* Right Side - Contact */}
          <div className="text-center md:text-right space-y-1">
            <a
              href="mailto:stephen@deenpropertiesuae.com"
              className="text-accent hover:text-primary transition-colors text-xs sm:text-sm font-medium block break-all"
            >
              stephen@deenpropertiesuae.com
            </a>
             <a href="tel:+971522817514" className="w-full">
            <p className="text-xs sm:text-sm text-[oklch(0.48_0_0)] font-light">+971 52 281 7514</p>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mt-5 sm:mt-6 pt-5 sm:pt-6">
          <p className="text-xs text-center px-2 text-muted-foreground font-light">
            © 2026 Stephen Omuria. All rights reserved. | Premium Real Estate Property Consultant
          </p>
        </div>
      </div>
    </footer>
  )
}
