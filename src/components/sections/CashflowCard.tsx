import { Card, CardContent } from "../ui/card.tsx";
import { Separator } from "../ui/separator.tsx";

function Line({ color, data }: { color: string; data: number[] }) {
  // very lightweight faux chart using CSS gradients
  const points = data.map((v, i) => `${(i / (data.length - 1)) * 100}% ${100 - v}%`).join(", ");
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `linear-gradient(${color} 0 0) content-box, radial-gradient(${color} 2px, transparent 2px)`,
        WebkitMask:
          `polygon(${points})`,
      }}
    />
  );
}

export function CashflowCard() {
  // 0-100 scale sample
  const income = [20, 30, 55, 35, 60, 70, 65];
  const expense = [18, 22, 28, 26, 30, 40, 35];

  return (
    <Card className="rounded-2xl overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-slate-500">Cashflow</div>
            <div className="mt-1 text-3xl font-extrabold">$12,000</div>
          </div>
          <button className="text-sm text-slate-600 bg-muted px-3 py-1.5 rounded-xl">Last 7 Days</button>
        </div>

        <Separator className="my-4" />

        <div className="relative h-44 rounded-xl bg-muted">
          {/* faux lines */}
          <div className="absolute inset-0 p-2">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <polyline fill="none" stroke="#84cc16" strokeWidth="2" points="0,80 16,70 33,45 50,65 66,40 83,30 100,35" />
              <polyline fill="none" stroke="#0f172a" strokeOpacity="0.6" strokeWidth="2" points="0,82 16,78 33,72 50,74 66,70 83,60 100,65" />
            </svg>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500" /> Income
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-slate-700" /> Expense
          </span>
        </div>
      </CardContent>
    </Card>
  );
}