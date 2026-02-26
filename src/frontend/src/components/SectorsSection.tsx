import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Landmark,
  Shield,
  Scale,
  HeartPulse,
  BookOpen,
  Building2,
  Banknote,
  AlertTriangle,
  TrendingDown,
  Users,
} from "lucide-react";

interface DataPoint {
  stat: string;
  detail: string;
  severity: "extreme" | "high" | "medium";
}

interface Sector {
  id: string;
  label: string;
  labelHindi: string;
  icon: React.ElementType;
  color: string;
  overview: string;
  dataPoints: DataPoint[];
}

const sectors: Sector[] = [
  {
    id: "politics",
    label: "Politics",
    labelHindi: "राजनीति",
    icon: Landmark,
    color: "crimson",
    overview: "India's political system is deeply corroded by money power, criminalization, and opacity.",
    dataPoints: [
      { stat: "₹16,000 Crore", detail: "Opaque electoral bond donations (2017-2024) — SC struck down scheme in Feb 2024", severity: "extreme" },
      { stat: "233 of 543 MPs", detail: "Have criminal cases as per ADR 2024 election analysis — 43% of Parliament", severity: "extreme" },
      { stat: "194 MPs", detail: "Serious criminal charges including murder, rape, kidnapping, extortion", severity: "extreme" },
      { stat: "₹38 Crore", detail: "Average MP assets declared in 2024 elections — massive wealth accumulation in politics", severity: "high" },
      { stat: "Cash-for-Votes", detail: "Multiple state elections seized ₹100s of crores in unaccounted cash; EC remains limited", severity: "high" },
      { stat: "5 State-owned Media", detail: "DD and AIR used as government mouthpiece; private media increasingly corporate-aligned", severity: "medium" },
    ],
  },
  {
    id: "police",
    label: "Police",
    labelHindi: "पुलिस",
    icon: Shield,
    color: "saffron",
    overview: "Police corruption touches every Indian — from FIR registration to traffic stops.",
    dataPoints: [
      { stat: "84%", detail: "Indians who interacted with police paid a bribe (Transparency International India survey)", severity: "extreme" },
      { stat: "100+ Deaths/yr", detail: "Custodial deaths in police custody annually; NCRB data consistently underreports", severity: "extreme" },
      { stat: "₹50-₹5,000", detail: "Routine bribe range from traffic police stops; institutionalized extortion ecosystem", severity: "high" },
      { stat: "FIR Refusal", detail: "FIRs routinely refused without payment; Supreme Court has repeatedly condemned this practice", severity: "high" },
      { stat: "Encounter Culture", detail: "Fake encounters used to eliminate criminals (and rivals); Uttar Pradesh leads with 180+ encounters 2017-2022", severity: "extreme" },
      { stat: "Political Tool", detail: "Police used to harass political opponents; 90%+ of cases against critics never reach trial", severity: "high" },
    ],
  },
  {
    id: "judiciary",
    label: "Judiciary",
    labelHindi: "न्यायपालिका",
    icon: Scale,
    color: "gold",
    overview: "Justice delayed is justice denied — India's courts are overwhelmed, underfunded, and not immune to corruption.",
    dataPoints: [
      { stat: "5 Crore+", detail: "Pending cases in Indian courts — 3 crore in district courts, 60 lakh in High Courts, 80,000 in SC", severity: "extreme" },
      { stat: "10-15 Years", detail: "Average time to resolve civil cases; criminal cases often 20-30 years for serious crimes", severity: "extreme" },
      { stat: "77th/142", detail: "India's judicial independence rank (WEF Global Competitiveness Report)", severity: "high" },
      { stat: "25% Vacancies", detail: "Judge vacancies in High Courts; India has 21 judges per million vs recommended 50", severity: "high" },
      { stat: "Cash-for-Judgment", detail: "Multiple judges arrested/suspended for corruption; 2019 SC impeachment proceedings against HC judge", severity: "extreme" },
      { stat: "RTI Exemption", detail: "Higher judiciary long resisted RTI; opaque collegium system for appointments raises concerns", severity: "medium" },
    ],
  },
  {
    id: "health",
    label: "Healthcare",
    labelHindi: "स्वास्थ्य",
    icon: HeartPulse,
    color: "crimson",
    overview: "Healthcare corruption kills. From ghost patients to absent doctors, India's health system bleeds money and lives.",
    dataPoints: [
      { stat: "40% Absenteeism", detail: "Government doctors absent from duty (World Bank study on 'truancy' in public health facilities)", severity: "extreme" },
      { stat: "2-10x Markup", detail: "Medicine procurement at 2-10 times market price; Rajasthan drug scam ₹4,600 Cr typical", severity: "extreme" },
      { stat: "₹5,000+ Crore", detail: "Estimated Ayushman Bharat ghost patient claims; insurance fraud in 5+ states investigated", severity: "extreme" },
      { stat: "COVID PPE Scam", detail: "AIIMS-Delhi, multiple state govts procured PPE kits at 5-10x MRP during COVID; CAG flagged ₹5,000 Cr+", severity: "extreme" },
      { stat: "NRHM Scam", detail: "₹10,000 Crore NRHM scam in UP; senior officials murdered to cover tracks", severity: "extreme" },
      { stat: "Private Hospital Collusion", detail: "Kickbacks from pharma companies to prescribe expensive drugs; Ayushman fraud in private hospitals", severity: "high" },
    ],
  },
  {
    id: "education",
    label: "Education",
    labelHindi: "शिक्षा",
    icon: BookOpen,
    color: "saffron",
    overview: "The future of India is being stolen — ghost teachers, paper leaks, and fake enrollment drain the education budget.",
    dataPoints: [
      { stat: "1.5 Lakh Ghost Teachers", detail: "UP alone had 1.5 lakh teachers on payroll who didn't exist or were absent; payroll ₹10,000 Cr+/yr", severity: "extreme" },
      { stat: "70+ Paper Leaks", detail: "Exam paper leaks 2015-2024 across UPSC, SSC, NEET, state boards; millions of students affected", severity: "extreme" },
      { stat: "₹1,12,899 Crore", detail: "Education budget 2024-25; significant percentage lost to ghost enrollment, fake schools, contractor fraud", severity: "high" },
      { stat: "University Seat Bribery", detail: "Medical seat selling: ₹1-5 Crore per seat in private medical colleges; CBI has hundreds of cases", severity: "extreme" },
      { stat: "Scholarship Fraud", detail: "Fake SC/ST/OBC scholarship claims; states like Bihar found 60% claims fraudulent in audits", severity: "high" },
      { stat: "Mid-Day Meal Scam", detail: "Ghost students, food quality violations; Bihar 2013 — 23 children died from pesticide-contaminated MDM food", severity: "extreme" },
    ],
  },
  {
    id: "infra",
    label: "Infrastructure",
    labelHindi: "बुनियादी ढांचा",
    icon: Building2,
    color: "gold",
    overview: "India's roads, bridges, and cities cost 3-5x global rates due to a deeply entrenched contractor-official nexus.",
    dataPoints: [
      { stat: "3-5x Global Cost", detail: "Road construction costs in India 3-5 times equivalent international rates; contractor-PWD nexus", severity: "extreme" },
      { stat: "10-20% Kickbacks", detail: "National Highway projects: 10-20% kickback as standard on all major contracts", severity: "extreme" },
      { stat: "Smart City Scam", detail: "CAG 2023 report: Smart City Mission — funds unspent, projects incomplete, no outcomes tracked", severity: "high" },
      { stat: "Railway Overpricing", detail: "Railway procurement: coaches, engines, track material at inflated prices; CVC flagged multiple cases", severity: "high" },
      { stat: "Bridge Collapses", detail: "20+ bridge collapses 2015-2023 due to substandard construction; recently 2 bridges in Gujarat (2022)", severity: "extreme" },
      { stat: "Mining Mafia", detail: "Illegal sand and stone mining worth ₹5,000+ Crore/yr; nexus between miners, police, politicians", severity: "extreme" },
    ],
  },
  {
    id: "banking",
    label: "Banking",
    labelHindi: "बैंकिंग",
    icon: Banknote,
    color: "crimson",
    overview: "India's banking system carries ₹10+ Lakh Crore in bad loans — money loaned to politically connected companies that never repaid.",
    dataPoints: [
      { stat: "₹12 Lakh Crore", detail: "Peak NPA (Non-Performing Assets / Bad Loans) in 2018; still ₹10+ Lakh Crore currently", severity: "extreme" },
      { stat: "3,000+ Willful Defaulters", detail: "Persons who can repay but choose not to; ₹3.5 Lakh Crore owed by these defaulters (RBI data)", severity: "extreme" },
      { stat: "9,000+ Bank Frauds", detail: "Bank fraud cases in last 5 years (CBI data); predominantly in PSU banks", severity: "extreme" },
      { stat: "Nirav Modi ₹13,500 Cr", detail: "PNB fraud: LoUs issued fraudulently; enabled by corrupt bank officials over 8 years without detection", severity: "extreme" },
      { stat: "IL&FS Crisis", detail: "Infrastructure lending company defaulted ₹94,000 Crore; rating agencies negligent, auditors complicit", severity: "extreme" },
      { stat: "PMLA Selectivity", detail: "ED pursues opposition-affiliated businesses aggressively; BJD, SP, Congress leaders disproportionately targeted (critics allege)", severity: "high" },
    ],
  },
];

const severityConfig: Record<string, { color: string; label: string; bgClass: string }> = {
  extreme: { color: "text-crimson", label: "EXTREME", bgClass: "bg-crimson/10 border-crimson/30 text-crimson" },
  high: { color: "text-saffron", label: "HIGH", bgClass: "bg-saffron/10 border-saffron/30 text-saffron" },
  medium: { color: "text-gold", label: "MEDIUM", bgClass: "bg-gold/10 border-gold/30 text-gold" },
};

export function SectorsSection() {
  return (
    <section id="sectors" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-saffron font-mono text-sm mb-4 border border-saffron/30 px-4 py-1.5 rounded-full bg-saffron/5">
            <TrendingDown className="w-4 h-4" />
            SECTOR-WISE ANALYSIS
          </div>
          <h2 className="section-heading text-5xl md:text-6xl text-foreground mb-3">
            क्षेत्र-वार <span className="text-gradient-saffron">भ्रष्टाचार</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            No sector of India is untouched. From the schoolroom to the courtroom, corruption has permeated every institution.
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="politics" className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-1 bg-card border border-border p-1.5 rounded-sm mb-8">
            {sectors.map((s) => {
              const Icon = s.icon;
              return (
                <TabsTrigger
                  key={s.id}
                  value={s.id}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium data-[state=active]:bg-saffron data-[state=active]:text-background rounded-sm transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{s.labelHindi}</span>
                  <span className="sm:hidden">{s.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {sectors.map((sector) => {
            const Icon = sector.icon;
            return (
              <TabsContent key={sector.id} value={sector.id} className="mt-0">
                {/* Sector header */}
                <div className={`bg-card border border-border rounded-t-sm p-6 border-b-0`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2.5 rounded-sm bg-${sector.color}/10 text-${sector.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{sector.label}</h3>
                      <p className="font-devanagari text-sm text-muted-foreground">{sector.labelHindi}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{sector.overview}</p>
                </div>

                {/* Data points */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-border rounded-b-sm overflow-hidden">
                  {sector.dataPoints.map((dp) => {
                    const sev = severityConfig[dp.severity];
                    return (
                      <div
                        key={dp.stat}
                        className="p-5 border-b border-r border-border last:border-b-0 hover:bg-secondary/20 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className={`text-xl font-bebas ${sev.color}`}>{dp.stat}</span>
                              <Badge variant="outline" className={`text-[10px] px-1.5 py-0 border ${sev.bgClass}`}>
                                {sev.label}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">{dp.detail}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Bottom note */}
        <div className="mt-10 flex items-start gap-3 bg-saffron/5 border border-saffron/20 rounded-sm p-5">
          <Users className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-foreground mb-1">The Human Cost</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every statistic above represents real people: the patient who died because medicines were substandard, the student
              whose scholarship was stolen, the family whose house was never built, the farmer who couldn't register their land
              complaint without a bribe. Corruption in India is not an abstraction — it is a daily violence against ordinary citizens.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
