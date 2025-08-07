import { Card, CardContent } from "../ui/card.tsx";
import { ArrowUpRight, ArrowDownRight, PiggyBank, LineChart } from "lucide-react";

type Props = {
  stats: { income: number; expense: number; savings: number; investment: number };
};

function Stat({ label, value, delta, positive, icon: Icon }: { label: string; value: number; delta: string; positive?: boolean; icon: any }) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Icon className="size-4 text-emerald-600" />
          {label}
          <span className={`ml-auto inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${positive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
            {positive ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
            {delta}
          </span>
        </div>
        <div className="mt-3 text-3xl font-extrabold">${value.toLocaleString()}</div>
      </CardContent>
    </Card>
  );
}

export function OverviewCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Stat label="Income" value={stats.income} delta="+17.8%" positive icon={LineChart} />
      <Stat label="Expense" value={stats.expense} delta="-2.45%" icon={ArrowDownRight} />
      <Stat label="Savings" value={stats.savings} delta="+1.5%" positive icon={PiggyBank} />
      <Stat label="Investment" value={stats.investment} delta="+3.85%" positive icon={ArrowUpRight} />
    </div>
  );
}