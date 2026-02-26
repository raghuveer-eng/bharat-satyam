import { useState, useEffect } from "react";
import { Menu, X, AlertTriangle } from "lucide-react";

const navLinks = [
  { href: "#home", label: "होम", labelEn: "Home" },
  { href: "#budget", label: "बजट", labelEn: "Budget" },
  { href: "#ghotale", label: "घोटाले", labelEn: "Scams" },
  { href: "#global", label: "वैश्विक तुलना", labelEn: "Global" },
  { href: "#sectors", label: "क्षेत्र", labelEn: "Sectors" },
  { href: "#kala-dhan", label: "काला धन", labelEn: "Black Money" },
  { href: "#samadhan", label: "समाधान", labelEn: "Solutions" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-transparent"
      }`}
    >
      {/* Ticker bar */}
      <div className="bg-crimson/90 overflow-hidden h-7 flex items-center">
        <div className="flex whitespace-nowrap ticker-animate">
          {["a", "b"].map((id) => (
            <span key={id} className="inline-flex items-center gap-6 px-4 text-xs font-medium text-white">
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="w-3 h-3" />
                India CPI Rank: 93/180 (2023)
              </span>
              <span>•</span>
              <span>₹15 Lakh Crore lost to corruption annually</span>
              <span>•</span>
              <span>39% Indians paid bribe in past year</span>
              <span>•</span>
              <span>5 Crore+ pending court cases</span>
              <span>•</span>
              <span>233 out of 543 MPs have criminal cases</span>
              <span>•</span>
              <span>Press Freedom Rank: 159/180</span>
              <span>•</span>
              <span>₹10+ Lakh Crore in bad bank loans</span>
              <span>•</span>
            </span>
          ))}
        </div>
      </div>

      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#home")}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-sm bg-saffron flex items-center justify-center font-bebas text-background text-lg font-bold">
            स
          </div>
          <div className="flex flex-col">
            <span className="font-bebas text-xl text-saffron tracking-widest leading-none">
              भारत सत्यम
            </span>
            <span className="text-[10px] text-muted-foreground font-mono tracking-[0.3em] leading-none">
              SATYAMEV JAYATE
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-saffron transition-colors duration-200 font-devanagari relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-saffron transition-all duration-200 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* CTA + Mobile */}
        <div className="flex items-center gap-3">
          <a
            href="https://cvc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-crimson text-white rounded-sm hover:bg-crimson/80 transition-colors"
          >
            <AlertTriangle className="w-3 h-3" />
            Report Corruption
          </a>
          <button
            type="button"
            className="lg:hidden p-2 text-foreground hover:text-saffron transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-card border-t border-border">
          <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="flex items-center justify-between px-3 py-2.5 text-sm text-foreground hover:text-saffron hover:bg-secondary/50 rounded-sm transition-colors text-left font-devanagari"
              >
                <span>{link.label}</span>
                <span className="text-xs text-muted-foreground">{link.labelEn}</span>
              </button>
            ))}
            <a
              href="https://cvc.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium bg-crimson text-white rounded-sm"
            >
              <AlertTriangle className="w-4 h-4" />
              Report Corruption — भ्रष्टाचार रिपोर्ट करें
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
