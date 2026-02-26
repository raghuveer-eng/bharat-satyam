import { Newspaper, AlertTriangle, Eye, Volume2, Lock } from "lucide-react";

const mediaFacts = [
  {
    stat: "159/180",
    label: "Press Freedom Rank",
    source: "RSF 2023",
    detail: "India ranked 159th — lower than many authoritarian states. The lowest among large democracies.",
    color: "crimson",
    severity: "extreme",
  },
  {
    stat: "100+ RTI Activists",
    label: "Killed Since 2005",
    source: "Commonwealth Human Rights Initiative",
    detail: "Right to Information activists murdered for exposing corruption at local and state levels; most cases unsolved.",
    color: "crimson",
    severity: "extreme",
  },
  {
    stat: "5-6 Conglomerates",
    label: "Control 70%+ News",
    source: "Reuters Institute 2023",
    detail: "Media concentration leads to news aligned with business interests; investigative journalism severely curtailed.",
    color: "saffron",
    severity: "high",
  },
  {
    stat: "UAPA / Sedition",
    label: "Against Journalists",
    source: "CPJ, RSF",
    detail: "Journalists arrested under UAPA (terror law), sedition, and NSA for covering protests, scams, and criticism of government.",
    color: "saffron",
    severity: "high",
  },
  {
    stat: "SLAPP Suits",
    label: "Legal Harassment",
    source: "IFJ 2023",
    detail: "Strategic Lawsuit Against Public Participation — media houses & politicians file frivolous suits to bankrupt independent journalists.",
    color: "gold",
    severity: "high",
  },
  {
    stat: "Paid News",
    label: "₹1000s Crore Industry",
    source: "Press Council of India",
    detail: "Political candidates pay ₹1–5 Lakh per 'news' item during elections. EC banned it; enforcement is nearly zero.",
    color: "gold",
    severity: "medium",
  },
];

const journalistsArrested = [
  { name: "Siddique Kappan", case: "UP journalist arrested while reporting on Hathras rape case (UAPA)", year: "2020" },
  { name: "Fahad Shah", case: "Kashmir journalist; arrested multiple times, longest serving journalist in custody", year: "2022" },
  { name: "Rupesh Kumar Singh", case: "Jharkhand journalist exposing mining mafia; UAPA charges", year: "2022" },
  { name: "Irfan Mehraj", case: "Kashmir; UAPA for reporting", year: "2023" },
  { name: "Mohammed Zubair", case: "Alt News founder arrested for 2018 tweet; bail obtained but harassment continues", year: "2022" },
];

const severityColors: Record<string, string> = {
  extreme: "text-crimson",
  high: "text-saffron",
  medium: "text-gold",
};

export function MediaSection() {
  return (
    <section id="media" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-saffron font-mono text-sm mb-4 border border-saffron/30 px-4 py-1.5 rounded-full bg-saffron/5">
            <Newspaper className="w-4 h-4" />
            MEDIA & DEMOCRACY
          </div>
          <h2 className="section-heading text-5xl md:text-6xl text-foreground mb-3">
            मीडिया और <span className="text-gradient-danger">लोकतंत्र</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A free press is democracy's immune system against corruption. India's press freedom has collapsed to its lowest point in recorded history.
          </p>
        </div>

        {/* Press Freedom Index highlight */}
        <div className="bg-card border border-crimson/40 rounded-sm p-6 mb-8 flex flex-col md:flex-row items-center gap-6">
          <div className="text-center md:text-left">
            <div className="text-xs font-mono text-muted-foreground mb-1">RSF PRESS FREEDOM INDEX 2023</div>
            <div className="text-6xl font-bebas text-crimson mb-1">159/180</div>
            <div className="text-sm text-muted-foreground">India's Press Freedom Rank</div>
          </div>
          <div className="h-px w-full bg-border md:h-20 md:w-px md:self-stretch" />
          <div className="flex-1 text-sm text-muted-foreground leading-relaxed">
            India scores{" "}
            <strong className="text-foreground">36.62/100</strong> on RSF's press freedom index — categorized as "difficult situation."
            This places India below countries like Russia (164), Pakistan (150), and just above Myanmar (173).
            India's decline accelerated from rank 80 in 2002 to 159 in 2023 — a{" "}
            <strong className="text-crimson">99-rank collapse</strong> in two decades.
          </div>
        </div>

        {/* Facts grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {mediaFacts.map((fact) => {
            const colorClass = severityColors[fact.severity];
            return (
              <div key={fact.label} className={`bg-card border border-border rounded-sm p-5 hover:border-${fact.color}/40 transition-colors`}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className={`text-xl font-bebas ${colorClass}`}>{fact.stat}</div>
                  <span className="text-[10px] font-mono text-muted-foreground border border-border px-1.5 py-0.5 rounded">{fact.source}</span>
                </div>
                <h4 className="font-semibold text-foreground text-sm mb-2">{fact.label}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{fact.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Journalists arrested */}
        <div className="bg-card border border-border rounded-sm overflow-hidden mb-8">
          <div className="px-5 py-4 border-b border-border flex items-center gap-2">
            <Lock className="w-4 h-4 text-crimson" />
            <h3 className="font-semibold text-foreground">Journalists Arrested / Harassed (Recent)</h3>
          </div>
          <div className="divide-y divide-border">
            {journalistsArrested.map((j) => (
              <div key={j.name} className="flex flex-col sm:flex-row sm:items-center gap-2 px-5 py-3 hover:bg-secondary/20">
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs text-muted-foreground border border-border px-1.5 py-0.5 rounded">{j.year}</span>
                  <span className="font-semibold text-foreground text-sm">{j.name}</span>
                </div>
                <span className="text-xs text-muted-foreground sm:ml-2">{j.case}</span>
              </div>
            ))}
          </div>
        </div>

        {/* TV media concentration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-saffron" />
              <h3 className="font-semibold text-foreground">Media Ownership Concentration</h3>
            </div>
            <div className="space-y-2 text-sm">
              {[
                { name: "Reliance (Mukesh Ambani)", channels: "Network18, TV18, CNN-News18, CNBC-TV18, 70+ channels" },
                { name: "Zee Media", channels: "Zee News, Zee Business, WION and 50+ channels" },
                { name: "India Today Group", channels: "India Today TV, Aaj Tak, Tez" },
                { name: "ABP Group", channels: "ABP News, ABP Ananda, ABP Majha" },
                { name: "NDTV (Adani)", channels: "NDTV 24x7, NDTV Profit, NDTV India (acquired 2022)" },
              ].map((m) => (
                <div key={m.name} className="border-l-2 border-saffron/30 pl-3">
                  <div className="font-medium text-foreground">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.channels}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Volume2 className="w-5 h-5 text-crimson" />
              <h3 className="font-semibold text-foreground">What's Being Suppressed</h3>
            </div>
            <div className="space-y-3">
              {[
                { topic: "Electoral Bond Data", note: "Full donor-recipient mapping still not publicly available despite SC order" },
                { topic: "Adani-Hindenburg Probe", note: "SEBI's report extensively redacted; opposition demands JPC probe rejected" },
                { topic: "Pegasus Spyware", note: "Phones of journalists, activists, judges targeted; govt denied but SC found prima facie case" },
                { topic: "PM CARES Fund", note: "₹10,000+ Crore received; exempt from CAG audit, RTI; no public accounting" },
                { topic: "Rafale Deal Pricing", note: "Cost per aircraft classified; CAG report on pricing still partially secret" },
              ].map((item) => (
                <div key={item.topic} className="flex items-start gap-2 text-sm">
                  <AlertTriangle className="w-3.5 h-3.5 text-crimson shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-foreground">{item.topic}:</span>{" "}
                    <span className="text-muted-foreground">{item.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
