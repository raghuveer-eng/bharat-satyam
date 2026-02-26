import { useEffect, useState } from "react";
import { TrendingDown, AlertCircle, Globe, ChevronDown } from "lucide-react";
import { LiveCorruptionCounter } from "./AnimatedCounter";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden hero-bg"
    >
      {/* India Map SVG background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
        <svg viewBox="0 0 400 500" className="w-full max-w-2xl h-auto" fill="none" aria-label="India map outline">
          <title>India Map</title>
          <path
            d="M200 40 L230 50 L280 70 L310 100 L330 140 L340 180 L320 220 L300 240 L290 280 L270 320 L240 370 L220 420 L200 460 L180 420 L160 370 L130 320 L110 280 L100 240 L80 220 L60 180 L70 140 L90 100 L120 70 L170 50 Z"
            fill="white"
          />
        </svg>
      </div>

      {/* Radial gradient overlays */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-saffron/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-crimson/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className={`max-w-5xl mx-auto text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Top label */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-saffron/30 bg-saffron/10 text-saffron text-sm font-mono mb-8">
            <span className="w-2 h-2 rounded-full bg-saffron animate-pulse" />
            TRANSPARENCY INTERNATIONAL CPI 2023 — INDIA RANK 93/180
          </div>

          {/* Main headline */}
          <h1 className="font-bebas text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-foreground leading-none tracking-wider mb-4">
            <span className="block text-gradient-saffron">भारत की</span>
            <span className="block">सच्चाई</span>
          </h1>

          <p className="font-devanagari text-xl md:text-2xl text-muted-foreground mb-3 leading-relaxed">
            The Truth of India
          </p>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto mb-12 leading-relaxed">
            Corruption costs India{" "}
            <strong className="text-saffron">₹12–20 Lakh Crore every year</strong>
            {" "}— stealing from hospitals, schools, roads, and every citizen's future.
          </p>

          {/* Live Counter */}
          <div className="relative inline-block mb-12">
            <div className="bg-card border border-crimson/40 rounded-sm p-6 md:p-8 min-w-[340px] pulse-danger">
              <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm mb-3 font-mono">
                <TrendingDown className="w-4 h-4 text-crimson" />
                ESTIMATED CORRUPTION LOSS TODAY (Real-time)
              </div>
              <div className="text-3xl md:text-4xl font-mono font-bold text-crimson mb-1">
                <LiveCorruptionCounter />
              </div>
              <div className="text-xs text-muted-foreground font-mono">
                Based on ₹15 Lakh Crore/year estimate • Since page loaded
              </div>
            </div>
          </div>

          {/* Quick stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto mb-12">
            {[
              { label: "CPI Rank", value: "93/180", sub: "Transparency Int'l 2023", color: "crimson" },
              { label: "Annual GDP Loss", value: "~5%", sub: "≈ ₹15 Lakh Crore", color: "saffron" },
              { label: "Bribe Payers", value: "39%", sub: "Households (TI Survey)", color: "crimson" },
              { label: "Pending Cases", value: "5 Cr+", sub: "In Indian courts", color: "saffron" },
            ].map((stat) => (
              <div key={stat.label} className={`bg-card border border-${stat.color}/30 rounded-sm p-3 text-center`}>
                <div className={`text-2xl font-bebas text-${stat.color}`}>{stat.value}</div>
                <div className="text-xs font-medium text-foreground mb-0.5">{stat.label}</div>
                <div className="text-[10px] text-muted-foreground">{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => document.querySelector("#budget")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 px-6 py-3 bg-saffron text-background font-semibold rounded-sm hover:bg-saffron/90 transition-colors"
            >
              <AlertCircle className="w-4 h-4" />
              Explore the Data
            </button>
            <button
              type="button"
              onClick={() => document.querySelector("#ghotale")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 px-6 py-3 border border-border text-foreground rounded-sm hover:border-saffron/50 hover:text-saffron transition-colors"
            >
              <Globe className="w-4 h-4" />
              Major Scams Timeline
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground animate-bounce">
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}
