import { AlertOctagon, Calendar } from "lucide-react";

interface Scam {
  year: string;
  name: string;
  nameHindi: string;
  amount: string;
  amountNum: number;
  description: string;
  severity: "extreme" | "high" | "medium";
}

const scams: Scam[] = [
  {
    year: "1992",
    name: "Harshad Mehta Securities Scam",
    nameHindi: "हर्षद मेहता सिक्योरिटीज़ घोटाला",
    amount: "₹4,000 Crore",
    amountNum: 4000,
    description: "Stockbroker exploited loopholes in the banking system to divert money to stock markets. Exposed systemic weaknesses in India's financial markets.",
    severity: "high",
  },
  {
    year: "1996",
    name: "Fodder Scam (Animal Husbandry)",
    nameHindi: "चारा घोटाला",
    amount: "₹950 Crore",
    amountNum: 950,
    description: "Bihar government officials fraudulently withdrew funds for non-existent livestock fodder. Lalu Prasad Yadav convicted in 2013.",
    severity: "medium",
  },
  {
    year: "2001",
    name: "Ketan Parekh Stock Scam",
    nameHindi: "केतन पारेख स्टॉक घोटाला",
    amount: "₹1,250 Crore",
    amountNum: 1250,
    description: "Stockbroker rigged tech stock prices with bank loans; similar to Harshad Mehta but focused on K-10 stocks.",
    severity: "medium",
  },
  {
    year: "2008",
    name: "Satyam Computers Fraud",
    nameHindi: "सत्यम कम्प्यूटर्स धोखाधड़ी",
    amount: "₹7,000 Crore",
    amountNum: 7000,
    description: "India's biggest corporate accounting fraud. Ramalinga Raju falsified accounts for years; destroyed investor wealth and employee livelihoods.",
    severity: "high",
  },
  {
    year: "2008",
    name: "2G Spectrum Scam",
    nameHindi: "2जी स्पेक्ट्रम घोटाला",
    amount: "₹1,76,000 Crore",
    amountNum: 176000,
    description: "Telecom minister A. Raja allocated 2G licenses below market price causing massive exchequer loss. CAG estimated ₹1.76 Lakh Crore loss to India.",
    severity: "extreme",
  },
  {
    year: "2010",
    name: "Commonwealth Games Scam",
    nameHindi: "राष्ट्रमंडल खेल घोटाला",
    amount: "₹70,000 Crore",
    amountNum: 70000,
    description: "Rampant corruption in Delhi CWG 2010 — inflated contracts, treadmills at ₹9 Lakh, fake billing, poor infrastructure. Suresh Kalmadi arrested.",
    severity: "extreme",
  },
  {
    year: "2012",
    name: "Coal Allocation Scam (Coalgate)",
    nameHindi: "कोयला आवंटन घोटाला (कोलगेट)",
    amount: "₹1,86,000 Crore",
    amountNum: 186000,
    description: "India's biggest scam by CAG estimate. Coal blocks worth ₹1.86 Lakh Crore given to private firms at throwaway prices under UPA government.",
    severity: "extreme",
  },
  {
    year: "2013",
    name: "NRHM Healthcare Scam",
    nameHindi: "राष्ट्रीय ग्रामीण स्वास्थ्य मिशन घोटाला",
    amount: "₹10,000 Crore",
    amountNum: 10000,
    description: "Massive fund embezzlement in UP's National Rural Health Mission. Several senior health officials murdered; CMO Vinod Arya killed as whistleblower.",
    severity: "extreme",
  },
  {
    year: "2016",
    name: "PNB Bank Fraud (Nirav Modi)",
    nameHindi: "पीएनबी बैंक धोखाधड़ी (नीरव मोदी)",
    amount: "₹13,500 Crore",
    amountNum: 13500,
    description: "Jeweller Nirav Modi and uncle Mehul Choksi used fraudulent Letters of Undertaking from PNB to steal ₹13,500 Crore. Both fled India before arrest.",
    severity: "extreme",
  },
  {
    year: "2018",
    name: "Vijay Mallya Kingfisher Default",
    nameHindi: "विजय माल्या किंगफिशर बैंक डिफॉल्ट",
    amount: "₹9,000 Crore",
    amountNum: 9000,
    description: "Kingfisher Airlines' ₹9,000 Crore bank loan default. Mallya escaped to UK; illustrates wilful defaulter system and nexus with bankers.",
    severity: "high",
  },
  {
    year: "2019",
    name: "Electoral Bonds Scheme",
    nameHindi: "चुनावी बॉन्ड योजना",
    amount: "₹16,000 Crore",
    amountNum: 16000,
    description: "Supreme Court struck down opaque electoral bond scheme in 2024. ₹16,000+ Crore in anonymous donations; BJP received 55% share. Quid-pro-quo concerns with shell companies.",
    severity: "extreme",
  },
  {
    year: "2023",
    name: "Adani-Hindenburg Report",
    nameHindi: "अडानी-हिंडनबर्ग रिपोर्ट",
    amount: "Market Cap Impact",
    amountNum: 120000,
    description: "US short-seller Hindenburg Research alleged stock manipulation, offshore shell companies, and accounting fraud. ₹12 Lakh Crore wiped in market cap at peak. India's SEBI probe controversial.",
    severity: "extreme",
  },
  {
    year: "Ongoing",
    name: "PMLA Cases",
    nameHindi: "पीएमएलए मामले",
    amount: "5,000+ Cases",
    amountNum: 0,
    description: "Enforcement Directorate has 5,000+ active PMLA (money laundering) cases. Conviction rate remains below 5%, suggesting selective enforcement or system failure.",
    severity: "high",
  },
];

const severityColor: Record<string, string> = {
  extreme: "crimson",
  high: "saffron",
  medium: "gold",
};

const severityLabel: Record<string, string> = {
  extreme: "EXTREME",
  high: "HIGH",
  medium: "MEDIUM",
};

function formatAmount(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} Lakh Crore`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K Crore`;
  return `₹${n} Crore`;
}

export function ScamsTimeline() {
  const totalKnownScams = scams
    .filter((s) => s.amountNum > 0)
    .reduce((sum, s) => sum + s.amountNum, 0);

  return (
    <section id="ghotale" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-crimson font-mono text-sm mb-4 border border-crimson/30 px-4 py-1.5 rounded-full bg-crimson/5">
            <AlertOctagon className="w-4 h-4" />
            MAJOR SCAMS TIMELINE
          </div>
          <h2 className="section-heading text-5xl md:text-6xl text-foreground mb-3">
            बड़े <span className="text-gradient-danger">घोटाले</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            India's most devastating financial scandals — from stock market manipulation to coal block giveaways
          </p>
          <div className="inline-block bg-crimson/10 border border-crimson/30 rounded-sm px-6 py-3">
            <span className="text-sm text-muted-foreground">Total Known Scams: </span>
            <span className="text-2xl font-bebas text-crimson ml-2">{formatAmount(totalKnownScams)}+</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line - desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-saffron via-crimson to-saffron/20 -translate-x-0.5" />

          <div className="space-y-8 md:space-y-10">
            {scams.map((scam, idx) => {
              const color = severityColor[scam.severity];
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={`${scam.year}-${scam.name}`}
                  className={`relative flex flex-col md:flex-row items-start gap-4 md:gap-8 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content card */}
                  <div className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                    <div className={`bg-card border border-border rounded-sm p-5 hover:border-${color}/40 transition-colors card-hover`}>
                      {/* Year + severity badge */}
                      <div className={`flex items-center gap-2 mb-3 ${isLeft ? "md:justify-end" : "md:justify-start"} flex-wrap`}>
                        <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-mono">
                          <Calendar className="w-3 h-3" />
                          {scam.year}
                        </div>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full bg-${color}/15 text-${color} border border-${color}/30`}>
                          {severityLabel[scam.severity]}
                        </span>
                      </div>

                      {/* Name */}
                      <h3 className="font-semibold text-foreground text-base leading-tight mb-0.5">
                        {scam.name}
                      </h3>
                      <p className="font-devanagari text-sm text-muted-foreground mb-3">{scam.nameHindi}</p>

                      {/* Amount */}
                      <div className={`text-2xl font-bebas text-${color} mb-3`}>{scam.amount}</div>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed">{scam.description}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className={`hidden md:flex w-5 h-5 rounded-full border-2 border-${color} bg-background shrink-0 mt-6 z-10 items-center justify-center`}>
                    <div className={`w-2 h-2 rounded-full bg-${color}`} />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom summary */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card border border-crimson/30 rounded-sm p-5 text-center">
            <div className="text-4xl font-bebas text-crimson mb-1">₹5+ Lakh Crore</div>
            <div className="text-sm text-muted-foreground">Total Known Scams Listed Above</div>
          </div>
          <div className="bg-card border border-saffron/30 rounded-sm p-5 text-center">
            <div className="text-4xl font-bebas text-saffron mb-1">&lt;5%</div>
            <div className="text-sm text-muted-foreground">PMLA Conviction Rate</div>
          </div>
          <div className="bg-card border border-gold/30 rounded-sm p-5 text-center">
            <div className="text-4xl font-bebas text-gold mb-1">30+ Years</div>
            <div className="text-sm text-muted-foreground">Average Scam-to-Conviction Wait</div>
          </div>
        </div>
      </div>
    </section>
  );
}
