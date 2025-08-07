import { Card, CardContent } from "../ui/card.tsx";
import { Progress } from "../ui/progress.tsx";

export function FinanceScore() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="text-sm text-slate-500">Finance Score</div>
        <div className="mt-2 rounded-xl border p-4 bg-white">
          <div className="text-xs text-slate-500">Finance Quality</div>
          <div className="mt-1 flex items-end justify-between">
            <div className="text-2xl font-extrabold">Excellent</div>
            <div className="text-xl font-semibold text-emerald-700">92%</div>
          </div>
          <Progress value={92} className="mt-3 h-3 bg-emerald-100 [&>div]:bg-emerald-500 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
}