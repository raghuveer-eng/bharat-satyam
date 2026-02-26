import { AnimatedCounter } from "./AnimatedCounter";
import { TrendingDown, Users, DollarSign, Scale, BarChart3 } from "lucide-react";

const stats = [
  {
    icon: BarChart3,
    value: 93,
    suffix: "/180",
    label: "CPI Rank 2023",
    sub: "Transparency International",
    color: "crimson",
    decimals: 0,
  },
  {
    icon: Users,
    value: 39,
    suffix: "%",
    label: "Paid Bribe",
    sub: "Households in past year",
    color: "saffron",
    decimals: 0,
  },
  {
    icon: DollarSign,
    value: 30,
    prefix: "₹",
    suffix: "+ Lakh Cr",
    label: "Black Money",
    sub: "Estimated in economy",
    color: "gold",
    decimals: 0,
  },
  {
    icon: Scale,
    value: 5,
    suffix: " Crore+",
    label: "Pending Cases",
    sub: "In Indian courts",
    color: "crimson",
    decimals: 0,
  },
  {
    icon: TrendingDown,
    value: 5,
    suffix: "% GDP",
    label: "Annual GDP Loss",
    sub: "≈ ₹15 Lakh Crore/year",
    color: "saffron",
    decimals: 0,
  },
];

export function StatsBar() {
  return (
    <section className="bg-card border-y border-border py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex flex-col items-center text-center gap-2 group">
                <div className={`p-2.5 rounded-sm bg-${stat.color}/10 text-${stat.color} group-hover:bg-${stat.color}/20 transition-colors`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className={`text-3xl md:text-4xl font-bebas text-${stat.color}`}>
                  <AnimatedCounter
                    end={stat.value}
                    prefix={stat.prefix ?? ""}
                    suffix={stat.suffix ?? ""}
                    decimals={stat.decimals}
                    duration={2200}
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground leading-tight">{stat.label}</div>
                  <div className="text-xs text-muted-foreground leading-tight mt-0.5">{stat.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
