import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Globe2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const cpiData = [
  { country: "Denmark", countryHi: "डेनमार्क", score: 90, rank: 1, category: "clean" },
  { country: "Finland", countryHi: "फिनलैंड", score: 87, rank: 2, category: "clean" },
  { country: "Singapore", countryHi: "सिंगापुर", score: 83, rank: 5, category: "clean" },
  { country: "UK", countryHi: "यूके", score: 71, rank: 20, category: "good" },
  { country: "USA", countryHi: "यूएसए", score: 69, rank: 24, category: "good" },
  { country: "China", countryHi: "चीन", score: 42, rank: 76, category: "medium" },
  { country: "India", countryHi: "भारत", score: 39, rank: 93, category: "poor", highlight: true },
  { country: "Brazil", countryHi: "ब्राज़ील", score: 36, rank: 104, category: "poor" },
  { country: "Pakistan", countryHi: "पाकिस्तान", score: 29, rank: 133, category: "bad" },
  { country: "Bangladesh", countryHi: "बांग्लादेश", score: 24, rank: 149, category: "bad" },
];

const otherRankings = [
  { metric: "Ease of Doing Business", india: "63/190", world: "Top 50", source: "World Bank", status: "medium" },
  { metric: "Press Freedom Index", india: "159/180", world: "Top 50 = free", source: "RSF 2023", status: "bad" },
  { metric: "Judicial Independence", india: "89/141", world: "Top 40 = strong", source: "WEF 2023", status: "poor" },
  { metric: "Rule of Law Index", india: "79/142", world: "Top 30 = high", source: "WJP 2023", status: "poor" },
  { metric: "Human Development Index", india: "132/191", world: "Top 60 = high", source: "UNDP 2023", status: "poor" },
  { metric: "Democracy Index", india: "108/167", world: "Top 30 = full demo", source: "EIU 2023", status: "poor" },
];

const categoryColors: Record<string, string> = {
  clean: "#22c55e",
  good: "#84cc16",
  medium: "#f59e0b",
  poor: "#f97316",
  bad: "#ef4444",
};

const statusColors: Record<string, string> = {
  medium: "text-gold",
  poor: "text-saffron",
  bad: "text-crimson",
  good: "text-green-400",
};

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: { country: string; rank: number; countryHi: string };
  }>;
}

function CustomTooltip({ active, payload }: TooltipProps) {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-card border border-border rounded-sm px-3 py-2 shadow-lg">
        <p className="font-semibold text-foreground">{d.country} ({d.countryHi})</p>
        <p className="text-sm text-muted-foreground">CPI Score: <span className="text-saffron font-mono">{payload[0].value}/100</span></p>
        <p className="text-sm text-muted-foreground">Rank: <span className="text-foreground font-mono">#{d.rank}</span></p>
      </div>
    );
  }
  return null;
}

export function GlobalComparison() {
  return (
    <section id="global" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-gold font-mono text-sm mb-4 border border-gold/30 px-4 py-1.5 rounded-full bg-gold/5">
            <Globe2 className="w-4 h-4" />
            GLOBAL COMPARISON
          </div>
          <h2 className="section-heading text-5xl md:text-6xl text-foreground mb-3">
            विश्व में <span className="text-gradient-saffron">भारत</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            India's position on Corruption Perceptions Index 2023 — ranked 93rd out of 180 countries with a score of 39/100
          </p>
        </div>

        {/* Bar chart */}
        <div className="bg-card border border-border rounded-sm p-6 mb-8">
          <h3 className="font-semibold text-foreground mb-1">Corruption Perceptions Index 2023</h3>
          <p className="text-xs text-muted-foreground mb-6">Score: 0 = highly corrupt, 100 = very clean | India: 39 (highlighted)</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cpiData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.015 30)" vertical={false} />
                <XAxis
                  dataKey="country"
                  tick={{ fontSize: 11, fill: "oklch(0.58 0.02 55)" }}
                  axisLine={{ stroke: "oklch(0.25 0.015 30)" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "oklch(0.58 0.02 55)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "oklch(0.72 0.19 55 / 0.05)" }} />
                <Bar dataKey="score" radius={[3, 3, 0, 0]}>
                  {cpiData.map((entry) => (
                    <Cell
                      key={entry.country}
                      fill={entry.highlight ? "oklch(0.55 0.22 27)" : categoryColors[entry.category]}
                      opacity={entry.highlight ? 1 : 0.75}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div className="flex flex-wrap gap-4 mt-4 text-xs">
            {[
              { color: "#22c55e", label: "Very Clean (80+)" },
              { color: "#84cc16", label: "Good (60-79)" },
              { color: "#f59e0b", label: "Moderate (40-59)" },
              { color: "#f97316", label: "Poor (30-39)" },
              { color: "#ef4444", label: "Bad (<30)" },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: l.color }} />
                <span className="text-muted-foreground">{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-sm overflow-hidden mb-8">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground">Detailed CPI Rankings 2023</h3>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-mono text-xs">RANK</TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs">COUNTRY</TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs">CPI SCORE</TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs hidden sm:table-cell">VISUAL</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cpiData.map((row) => (
                <TableRow
                  key={row.country}
                  className={`border-border ${row.highlight ? "bg-crimson/5 border-l-2 border-l-crimson" : "hover:bg-secondary/30"}`}
                >
                  <TableCell className="font-mono text-sm text-muted-foreground">#{row.rank}</TableCell>
                  <TableCell>
                    <div>
                      <span className={`font-semibold ${row.highlight ? "text-crimson" : "text-foreground"}`}>
                        {row.country} {row.highlight && "🇮🇳"}
                      </span>
                      <span className="ml-2 font-devanagari text-xs text-muted-foreground">{row.countryHi}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono font-semibold" style={{ color: categoryColors[row.category] }}>
                      {row.score}/100
                    </span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell w-40">
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${row.score}%`,
                          backgroundColor: categoryColors[row.category],
                        }}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Other Rankings */}
        <div>
          <h3 className="font-bebas text-2xl text-foreground mb-4 tracking-wide">Other Global Rankings</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherRankings.map((r) => (
              <div key={r.metric} className="bg-card border border-border rounded-sm p-4 hover:border-saffron/30 transition-colors">
                <div className="text-xs font-mono text-muted-foreground mb-1">{r.source}</div>
                <h4 className="font-semibold text-foreground text-sm mb-2">{r.metric}</h4>
                <div className={`text-2xl font-bebas ${statusColors[r.status]}`}>{r.india}</div>
                <div className="text-xs text-muted-foreground mt-1">{r.world}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
