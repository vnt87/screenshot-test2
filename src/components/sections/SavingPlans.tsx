import { Card, CardContent } from "../ui/card.tsx";
import { Progress } from "../ui/progress.tsx";
import { Plus } from "lucide-react";
import { Button } from "../ui/button.tsx";

const plans = [
  { name: "Emergency Fund", current: 4500, total: 10000, color: "bg-emerald-500" },
  { name: "Retirement Fund", current: 5000, total: 20000, color: "bg-lime-500" },
  { name: "Vacation Fund", current: 2500, total: 5000, color: "bg-emerald-600" },
];

export function SavingPlans() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-slate-500">Saving Plans</div>
            <div className="text-2xl font-extrabold">$12,000</div>
          </div>
          <Button size="sm" className="rounded-full">
            <Plus className="size-4 mr-1" /> Add Plans
          </Button>
        </div>

        <div className="mt-4 space-y-4">
          {plans.map((p) => {
            const pct = Math.round((p.current / p.total) * 100);
            return (
              <div key={p.name} className="space-y-2">
                <div className="text-sm font-medium">{p.name}</div>
                <Progress value={pct} className="h-3 rounded-full bg-muted [&>div]:rounded-full" />
                <div className="text-xs text-slate-500">
                  ${p.current.toLocaleString()} / ${p.total.toLocaleString()} <span className="ml-1 font-semibold text-slate-700">{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}