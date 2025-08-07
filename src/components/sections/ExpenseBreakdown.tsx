import { Card, CardContent } from "../ui/card.tsx";
import { Badge } from "../ui/badge.tsx";

export function ExpenseBreakdown() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">Expense Breakdown</div>
          <Badge className="rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Today</Badge>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 items-center">
          <div className="relative aspect-square">
            <svg viewBox="0 0 36 36" className="w-full h-full">
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#e2e8f0" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#84cc16" strokeWidth="3" strokeDasharray="60 40" strokeLinecap="round" />
              <circle cx="18" cy="18" r="12" fill="none" stroke="#bbf7d0" strokeWidth="3" strokeDasharray="40 60" strokeLinecap="round" />
              <circle cx="18" cy="18" r="8" fill="none" stroke="#d9f99d" strokeWidth="3" strokeDasharray="30 70" strokeLinecap="round" />
            </svg>
          </div>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-center justify-between"><span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-500" /> Food & Dining</span><span>50%</span></li>
            <li className="flex items-center justify-between"><span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-lime-400" /> Utilities</span><span>30%</span></li>
            <li className="flex items-center justify-between"><span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-200" /> Investment</span><span>20%</span></li>
          </ul>
        </div>

        <div className="mt-4">
          <div className="text-xs text-slate-500">Total Expense</div>
          <div className="mt-1 font-extrabold text-2xl">$1,000 <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full align-middle">+1.5%</span></div>
        </div>
      </CardContent>
    </Card>
  );
}