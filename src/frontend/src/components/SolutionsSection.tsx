import {
  CheckCircle,
  Zap,
  Shield,
  Scale,
  Users,
  Phone,
  ExternalLink,
  FileText,
  Globe,
  Heart,
  Lightbulb,
} from "lucide-react";

const solutions = [
  {
    icon: Scale,
    title: "Strengthen Lokpal",
    titleHindi: "लोकपाल को मजबूत करें",
    description: "Lokpal was passed in 2013 after massive public pressure but remains toothless. It needs independent funding, suo motu powers, and jurisdiction over the PM with sufficient safeguards.",
    status: "Partial — Lokpal appointed 2019, but under-resourced",
    color: "saffron",
  },
  {
    icon: Zap,
    title: "Electoral Reform",
    titleHindi: "चुनाव सुधार",
    description: "State funding of elections, mandatory criminal case fast-tracking for politicians, proportional representation to reduce money power, and strict enforcement of model code.",
    status: "Critical — Electoral bonds struck down, but problem persists",
    color: "crimson",
  },
  {
    icon: Shield,
    title: "Judicial Reforms",
    titleHindi: "न्यायिक सुधार",
    description: "Fast-track courts for corruption cases, time-bound judgment delivery (180 days for financial crimes), transparent collegium appointments, and doubling judge vacancies.",
    status: "Urgent — 5 crore pending cases crisis",
    color: "gold",
  },
  {
    icon: FileText,
    title: "Whistleblower Protection",
    titleHindi: "व्हिसलब्लोअर संरक्षण",
    description: "Whistleblowers Protection Act 2014 passed but never notified in rules. Real protection needed — anonymous reporting, legal aid, witness protection, financial rewards.",
    status: "Law exists but not enforced effectively",
    color: "saffron",
  },
  {
    icon: Globe,
    title: "E-Governance & Tech",
    titleHindi: "ई-गवर्नेंस और तकनीक",
    description: "Reduce human discretion through automation: Direct Benefit Transfer expansion, digitized land records, online procurement with AI monitoring, facial recognition for beneficiary verification.",
    status: "Progress made — but implementation gaps remain",
    color: "crimson",
  },
  {
    icon: Users,
    title: "Citizens' Role",
    titleHindi: "नागरिकों की भूमिका",
    description: "Use RTI to demand government information. Vote for candidates with clean records (check ADR India). Report corruption on CVC portal. Don't pay bribes — or document and report.",
    status: "YOU can make a difference right now",
    color: "gold",
  },
  {
    icon: Lightbulb,
    title: "Independent Audit Bodies",
    titleHindi: "स्वतंत्र ऑडिट संस्थाएं",
    description: "Strengthen CAG independence, mandate real-time online publication of all CAG reports, create state-level anti-corruption units with civil society representation.",
    status: "CAG exists but reports often ignored",
    color: "saffron",
  },
  {
    icon: Heart,
    title: "Education & Awareness",
    titleHindi: "शिक्षा और जागरूकता",
    description: "Anti-corruption curricula in schools, civil society watchdog funding, media literacy programs, and transparency in political party finances education.",
    status: "Long-term systemic change",
    color: "crimson",
  },
];

const reportLinks = [
  {
    name: "Central Vigilance Commission",
    url: "https://cvc.gov.in",
    desc: "Report central govt corruption",
    hotline: "1964",
  },
  {
    name: "Anti-Corruption Helpline",
    url: "https://anticorruptionhelpline.gov.in",
    desc: "National anti-corruption helpline",
    hotline: "1064",
  },
  {
    name: "RTI Online Portal",
    url: "https://rtionline.gov.in",
    desc: "File Right to Information requests",
    hotline: null,
  },
  {
    name: "Vigilance Awareness Week",
    url: "https://cvc.gov.in/vaw.htm",
    desc: "CVC annual awareness initiative",
    hotline: null,
  },
  {
    name: "ADR India (Voter Info)",
    url: "https://adrindia.org",
    desc: "Check candidate criminal & asset records",
    hotline: null,
  },
];

export function SolutionsSection() {
  return (
    <section id="samadhan" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-saffron font-mono text-sm mb-4 border border-saffron/30 px-4 py-1.5 rounded-full bg-saffron/5">
            <CheckCircle className="w-4 h-4" />
            SOLUTIONS
          </div>
          <h2 className="section-heading text-5xl md:text-6xl text-foreground mb-3">
            <span className="text-gradient-saffron">समाधान</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Corruption is not inevitable. Countries like Denmark, Finland, and Singapore have built clean governance.
            India can too — with systemic reform and citizen action.
          </p>
        </div>

        {/* Solutions grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {solutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <div key={sol.title} className={`bg-card border border-border rounded-sm p-5 hover:border-${sol.color}/40 transition-colors card-hover`}>
                <div className="flex items-start gap-3">
                  <div className={`p-2.5 rounded-sm bg-${sol.color}/10 text-${sol.color} shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-semibold text-foreground">{sol.title}</h3>
                      <span className="font-devanagari text-xs text-muted-foreground">({sol.titleHindi})</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{sol.description}</p>
                    <div className={`text-xs font-mono px-2.5 py-1 rounded-full inline-block bg-${sol.color}/10 text-${sol.color} border border-${sol.color}/30`}>
                      {sol.status}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Report Corruption */}
        <div className="bg-card border border-saffron/30 rounded-sm p-6 mb-8">
          <div className="flex items-center gap-2 mb-5">
            <Phone className="w-5 h-5 text-saffron" />
            <h3 className="font-semibold text-foreground text-lg">Report Corruption Now — भ्रष्टाचार रिपोर्ट करें</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reportLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 p-3.5 bg-secondary/30 rounded-sm hover:bg-secondary/60 transition-colors border border-transparent hover:border-saffron/30 group"
              >
                <ExternalLink className="w-4 h-4 text-saffron shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="font-medium text-foreground text-sm">{link.name}</div>
                  <div className="text-xs text-muted-foreground mb-1">{link.desc}</div>
                  {link.hotline && (
                    <div className="font-mono font-bold text-saffron text-sm">📞 {link.hotline}</div>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Satyamev Jayate */}
        <div className="text-center bg-gradient-to-br from-saffron/10 via-card to-crimson/10 border border-saffron/20 rounded-sm p-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-4 left-4 text-9xl font-devanagari text-saffron select-none">स</div>
            <div className="absolute bottom-4 right-4 text-9xl font-devanagari text-crimson select-none">त</div>
          </div>
          <div className="relative z-10">
            <div className="font-devanagari text-4xl md:text-5xl text-saffron mb-3">सत्यमेव जयते</div>
            <div className="font-bebas text-xl md:text-2xl text-foreground/60 tracking-widest mb-4">SATYAMEV JAYATE</div>
            <div className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              "Truth alone triumphs." — From the Mundaka Upanishad. India's national motto.
              The first step to fighting corruption is acknowledging its existence and scale.
              Every informed citizen is a node of resistance.
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-muted-foreground">
              <span>Know Your Rights</span>
              <span className="text-saffron">→</span>
              <span>Use RTI</span>
              <span className="text-saffron">→</span>
              <span>Vote Informed</span>
              <span className="text-saffron">→</span>
              <span>Report Corruption</span>
              <span className="text-saffron">→</span>
              <span>Demand Accountability</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
