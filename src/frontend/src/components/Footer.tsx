import { ExternalLink, Heart } from "lucide-react";

const dataSources = [
  { name: "Transparency International", url: "https://transparency.org" },
  { name: "CAG Reports", url: "https://cag.gov.in" },
  { name: "World Bank", url: "https://worldbank.org" },
  { name: "CBI", url: "https://cbi.gov.in" },
  { name: "NCRB", url: "https://ncrb.gov.in" },
  { name: "ADR India", url: "https://adrindia.org" },
  { name: "RSF", url: "https://rsf.org" },
  { name: "RBI Annual Report", url: "https://rbi.org.in" },
  { name: "WEF Global Reports", url: "https://weforum.org" },
  { name: "UNDP HDI", url: "https://hdr.undp.org" },
];

const quickLinks = [
  { href: "#home", label: "होम / Home" },
  { href: "#budget", label: "बजट / Budget" },
  { href: "#ghotale", label: "घोटाले / Scams" },
  { href: "#global", label: "वैश्विक / Global" },
  { href: "#sectors", label: "क्षेत्र / Sectors" },
  { href: "#kala-dhan", label: "काला धन / Black Money" },
  { href: "#media", label: "मीडिया / Media" },
  { href: "#samadhan", label: "समाधान / Solutions" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      {/* Main footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-sm bg-saffron flex items-center justify-center font-bebas text-background text-base">
                स
              </div>
              <div>
                <div className="font-bebas text-lg text-saffron tracking-widest leading-none">भारत सत्यम</div>
                <div className="text-[10px] text-muted-foreground font-mono tracking-widest">SATYAMEV JAYATE</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              An awareness portal dedicated to exposing corruption in India through verified data, official reports,
              and global comparative analysis.
            </p>
            <div className="text-xs font-mono text-muted-foreground/60 bg-secondary/30 rounded-sm p-3 leading-relaxed">
              यह जानकारी जागरूकता के लिए है। All data sourced from official reports, international indices,
              and verified research. For educational purposes only.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-bebas text-xl tracking-wide">Quick Links</h3>
            <div className="grid grid-cols-2 gap-1.5">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-sm text-muted-foreground hover:text-saffron transition-colors py-0.5 font-devanagari"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Data Sources */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-bebas text-xl tracking-wide">Data Sources</h3>
            <div className="flex flex-wrap gap-2">
              {dataSources.map((src) => (
                <a
                  key={src.name}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-secondary/50 text-muted-foreground hover:text-saffron hover:bg-secondary rounded-sm transition-colors"
                >
                  {src.name}
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
            <span>© 2026 Bharat Satyam. Built with</span>
            <Heart className="w-3.5 h-3.5 text-crimson fill-crimson" />
            <span>using</span>
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-saffron hover:underline"
            >
              caffeine.ai
            </a>
          </div>
          <div className="font-devanagari text-muted-foreground/60">
            सत्यमेव जयते | Truth Alone Triumphs
          </div>
        </div>
      </div>
    </footer>
  );
}
