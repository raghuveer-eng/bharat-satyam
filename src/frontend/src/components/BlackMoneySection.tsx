import { DollarSign, Globe, FileText, TrendingDown, AlertCircle, BarChart3 } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

const blackMoneyFacts = [
  {
    icon: DollarSign,
    stat: "₹30-90 Lakh Crore",
    label: "Black Money Estimate",
    detail: "Various government and independent estimates of total black money in circulation within India — equivalent to 30-90% of GDP",
    color: "crimson",
  },
  {
    icon: Globe,
    stat: "$2.3 Billion",
    label: "Swiss Bank Deposits",
    detail: "Peak Indian deposits in Swiss banks (Swiss National Bank data). Post-2018 AEOI, amounts declined but haven't disappeared",
    color: "saffron",
  },
  {
    icon: FileText,
    stat: "500+ Indians",
    label: "Panama Papers",
    detail: "Named in the 2016 Panama Papers leak — offshore shell companies, trusts, and accounts used to hide wealth",
    color: "gold",
  },
  {
    icon: FileText,
    stat: "380+ Indians",
    label: "Pandora Papers",
    detail: "Named in 2021 Pandora Papers — politicians, businessmen, film stars with offshore accounts",
    color: "saffron",
  },
  {
    icon: TrendingDown,
    stat: "11% Tax/GDP",
    label: "India's Tax/GDP Ratio",
    detail: "vs OECD average of 34% — massive tax evasion; India collects far less than comparable economies",
    color: "crimson",
  },
  {
    icon: BarChart3,
    stat: "8 Crore Filers",
    label: "Out of 140 Crore",
    detail: "Only 8 crore Indians file income tax returns out of 140 crore population; massive informal economy enabling evasion",
    color: "gold",
  },
];

const demonetizationFacts = [
  { label: "Old Notes Issued", value: "₹15.44 Lakh Crore" },
  { label: "Notes Returned", value: "₹15.31 Lakh Crore (99.3%)" },
  { label: "Expected Return", value: "70-80% (RBI target)" },
  { label: "Black Money Destroyed", value: "~Zero (failed)" },
  { label: "Impact on Counterfeit Notes", value: "Minimal — rose post-2016" },
  { label: "Digital Payments Growth", value: "Positive side effect" },
];

export function BlackMoneySection() {
  return (
    <section id="kala-dhan" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-gold font-mono text-sm mb-4 border border-gold/30 px-4 py-1.5 rounded-full bg-gold/5">
            <DollarSign className="w-4 h-4" />
            BLACK MONEY ANALYSIS
          </div>
          <h2 className="section-heading text-5xl md:text-6xl text-foreground mb-3">
            काला <span className="text-gradient-danger">धन</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Unaccounted wealth hidden from taxation, stashed in offshore accounts, and laundered through real estate and hawala channels
          </p>
        </div>

        {/* Big stat */}
        <div className="text-center mb-12">
          <div className="inline-block bg-card border border-gold/30 rounded-sm p-8">
            <div className="text-xs font-mono text-muted-foreground mb-2">ESTIMATED TOTAL BLACK MONEY IN INDIA</div>
            <div className="text-5xl md:text-6xl font-bebas text-gold mb-1">
              <AnimatedCounter end={90} suffix=" Lakh Crore" prefix="₹" duration={2500} />
            </div>
            <div className="text-sm text-muted-foreground">Upper Estimate | ≈ 30% of India's GDP</div>
          </div>
        </div>

        {/* Facts grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {blackMoneyFacts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div key={fact.label} className={`bg-card border border-border rounded-sm p-5 hover:border-${fact.color}/40 transition-colors card-hover`}>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`p-2 rounded-sm bg-${fact.color}/10 text-${fact.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{fact.label}</span>
                </div>
                <div className={`text-2xl font-bebas text-${fact.color} mb-2`}>{fact.stat}</div>
                <p className="text-sm text-muted-foreground leading-relaxed">{fact.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Hawala section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Hawala */}
          <div className="bg-card border border-border rounded-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-5 h-5 text-saffron" />
              <h3 className="font-semibold text-foreground">Hawala Network</h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="text-2xl font-bebas text-saffron">₹30,000 Crore+</div>
                <div className="text-sm text-muted-foreground">Estimated annual hawala transactions</div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                India's hawala network — informal money transfer systems — moves massive sums across borders
                without formal banking. Used for remittances, political financing, and terror funding.
                India-Dubai-Gulf corridor is a major hawala route.
              </p>
              <div className="bg-saffron/5 border border-saffron/20 rounded-sm p-3 text-xs text-muted-foreground">
                ED has investigated 500+ hawala operators; most are front businesses in jewelry, travel, and import-export.
              </div>
            </div>
          </div>

          {/* Demonetization */}
          <div className="bg-card border border-border rounded-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-crimson" />
              <h3 className="font-semibold text-foreground">Demonetization Failure (Nov 2016)</h3>
            </div>
            <div className="space-y-2.5 mb-4">
              {demonetizationFacts.map((f) => (
                <div key={f.label} className="flex justify-between items-start gap-4 text-sm border-b border-border pb-2 last:border-0">
                  <span className="text-muted-foreground">{f.label}</span>
                  <span className="font-mono text-foreground font-medium text-right shrink-0">{f.value}</span>
                </div>
              ))}
            </div>
            <div className="bg-crimson/5 border border-crimson/20 rounded-sm p-3 text-xs text-crimson">
              99.3% of demonetized notes returned to banks — nearly zero black money was destroyed. The exercise
              cost the economy ₹1.5 Lakh Crore and devastated the informal economy, but failed its stated objective.
            </div>
          </div>
        </div>

        {/* Real estate black money */}
        <div className="bg-card border border-border rounded-sm p-6">
          <div className="flex items-start gap-3">
            <TrendingDown className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-foreground mb-3">Real Estate: India's Biggest Black Money Sink</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                {[
                  { v: "30-50%", l: "Typical under-valuation", s: "of property transactions paid in cash/black money" },
                  { v: "₹28 Lakh Cr", l: "RE market size", s: "Estimated 30-40% of transactions have black component" },
                  { v: "RERA (2016)", l: "Regulation introduced", s: "But enforcement remains weak; benami transactions continue" },
                ].map((item) => (
                  <div key={item.l} className="text-center bg-secondary/30 rounded-sm p-3">
                    <div className="text-2xl font-bebas text-gold">{item.v}</div>
                    <div className="text-xs font-semibold text-foreground mb-0.5">{item.l}</div>
                    <div className="text-xs text-muted-foreground">{item.s}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Indian real estate has traditionally been the primary vehicle for black money storage.
                Benami transactions — property registered in other people's names — are common.
                The Benami Transactions Act 2016 has seen limited enforcement; fewer than 1,000 properties
                attached in 7 years.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
