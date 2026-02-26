import { IndianRupee, TrendingDown, AlertTriangle, Building2, HeartPulse, BookOpen, Wheat, Shield, Truck } from "lucide-react";

interface BudgetItem {
  label: string;
  hindi: string;
  allocated: number;
  reached: number;
  note: string;
  icon: React.ElementType;
  concern: string;
}

const budgetItems: BudgetItem[] = [
  {
    label: "MGNREGA",
    hindi: "मनरेगा",
    allocated: 86000,
    reached: 58000,
    note: "₹86,000 Crore budget",
    icon: Wheat,
    concern: "25-40% siphoned (₹21,000–34,000 Cr) through fake muster rolls, ghost workers",
  },
  {
    label: "Health Budget",
    hindi: "स्वास्थ्य बजट",
    allocated: 89287,
    reached: 58000,
    note: "₹89,287 Crore allocated",
    icon: HeartPulse,
    concern: "Medicine procurement at inflated 2-10x rates; ghost patients in Ayushman Bharat",
  },
  {
    label: "Education Budget",
    hindi: "शिक्षा बजट",
    allocated: 112899,
    reached: 78000,
    note: "₹1,12,899 Crore allocated",
    icon: BookOpen,
    concern: "Ghost teachers (1.5 lakh in UP alone); 70+ exam paper leaks (2015-2024)",
  },
  {
    label: "Infrastructure",
    hindi: "बुनियादी ढांचा",
    allocated: 100000,
    reached: 65000,
    note: "NH/road projects",
    icon: Truck,
    concern: "Road costs 3-5x international rates; 10-20% kickbacks in contractor-official nexus",
  },
  {
    label: "Defense Procurement",
    hindi: "रक्षा खरीद",
    allocated: 150000,
    reached: 110000,
    note: "₹6.2 Lakh Crore defense budget",
    icon: Shield,
    concern: "Bofors (₹64 Cr kickbacks), AgustaWestland ₹3,600 Cr helicopter deal; pricing irregularities",
  },
  {
    label: "PM Awas Yojana",
    hindi: "पीएम आवास योजना",
    allocated: 54500,
    reached: 36000,
    note: "₹54,500 Crore budget",
    icon: Building2,
    concern: "Fake beneficiaries, ghost houses built on paper; local official-contractor collusion",
  },
  {
    label: "Mid-Day Meal",
    hindi: "मध्याह्न भोजन",
    allocated: 12467,
    reached: 8000,
    note: "₹12,467 Crore budget",
    icon: Wheat,
    concern: "Ghost students, poor quality food, contractor cartel; 30-40% leakage reported",
  },
];

function BudgetBar({ allocated, reached, label }: { allocated: number; reached: number; label: string }) {
  const pct = Math.round((reached / allocated) * 100);
  const leakage = 100 - pct;
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-xs text-muted-foreground">
        <span>Actual Impact Reached</span>
        <span className="text-crimson font-mono">{leakage}% leaked/wasted</span>
      </div>
      <div className="h-3 bg-secondary rounded-full overflow-hidden flex">
        <div
          className="h-full rounded-l-full transition-all duration-1000 progress-bar-saffron"
          style={{ width: `${pct}%` }}
          title={`${label}: ${pct}% reached beneficiaries`}
        />
        <div
          className="h-full flex-1 bg-crimson/30"
          title={`${leakage}% lost to corruption`}
        />
      </div>
      <div className="flex justify-between text-xs font-mono">
        <span className="text-saffron">{pct}% reaches people</span>
        <span className="text-crimson">{leakage}% lost</span>
      </div>
    </div>
  );
}

export function BudgetSection() {
  return (
    <section id="budget" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-saffron font-mono text-sm mb-4 border border-saffron/30 px-4 py-1.5 rounded-full bg-saffron/5">
            <IndianRupee className="w-4 h-4" />
            BUDGET ANALYSIS
          </div>
          <h2 className="section-heading text-5xl md:text-6xl text-foreground mb-3">
            बजट में <span className="text-gradient-saffron">भ्रष्टाचार</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base">
            Union Budget 2024-25: ₹47.65 Lakh Crore total. CAG reports consistently find{" "}
            <strong className="text-crimson">15–30% leakage</strong> in government schemes.
          </p>
        </div>

        {/* Total budget highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-card border border-saffron/30 rounded-sm p-6 text-center">
            <div className="text-4xl font-bebas text-saffron mb-1">₹47.65 Lakh Cr</div>
            <div className="text-sm text-muted-foreground">Union Budget 2024-25</div>
          </div>
          <div className="bg-card border border-crimson/30 rounded-sm p-6 text-center">
            <div className="text-4xl font-bebas text-crimson mb-1">₹7–14 Lakh Cr</div>
            <div className="text-sm text-muted-foreground">Estimated Annual Leakage (15-30%)</div>
          </div>
          <div className="bg-card border border-gold/30 rounded-sm p-6 text-center">
            <div className="text-4xl font-bebas text-gold mb-1">5 Crore+</div>
            <div className="text-sm text-muted-foreground">People denied rightful benefits</div>
          </div>
        </div>

        {/* Budget items grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {budgetItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-card border border-border rounded-sm p-5 hover:border-saffron/40 transition-colors card-hover"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 bg-saffron/10 rounded-sm text-saffron shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-foreground">{item.label}</h3>
                      <span className="font-devanagari text-sm text-muted-foreground">({item.hindi})</span>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">{item.note}</div>
                  </div>
                </div>

                <BudgetBar
                  allocated={item.allocated}
                  reached={item.reached}
                  label={item.label}
                />

                <div className="mt-3 flex items-start gap-2 text-xs text-crimson/80 bg-crimson/5 border border-crimson/20 rounded-sm p-2.5">
                  <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <span>{item.concern}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CAG note */}
        <div className="mt-10 bg-saffron/5 border border-saffron/20 rounded-sm p-6">
          <div className="flex items-start gap-3">
            <TrendingDown className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-foreground mb-1">CAG (Comptroller and Auditor General) Findings</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The CAG consistently flags massive irregularities: unspent funds returned, funds diverted to non-scheme purposes,
                payments to non-existent beneficiaries, and inflated procurements. The 2022-23 CAG report flagged ₹1.03 Lakh Crore
                in irregularities across central and state schemes. Money that was meant to lift India's poorest is routinely stolen
                by a nexus of officials, contractors, and political middlemen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
