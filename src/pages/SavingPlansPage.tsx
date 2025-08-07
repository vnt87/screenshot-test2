import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { Plus, ChevronRight, Users, CalendarDays, Timer, PiggyBank } from "lucide-react";

type Plan = {
  name: string;
  current: number;
  target: number;
  status: "In Progress" | "Completed" | "Behind Schedule";
  iconBg: string;
};

const PLANS: Plan[] = [
  { name: "Emergency Fund", current: 6000, target: 10000, status: "In Progress", iconBg: "bg-emerald-50" },
  { name: "Vacation Fund", current: 3000, target: 5000, status: "In Progress", iconBg: "bg-lime-50" },
  { name: "Retirement Fund", current: 5600, target: 20000, status: "In Progress", iconBg: "bg-emerald-50" },
  { name: "Home Down Payment", current: 25000, target: 25000, status: "Completed", iconBg: "bg-emerald-50" },
  { name: "Education Fund (for children)", current: 6000, target: 15000, status: "In Progress", iconBg: "bg-lime-50" },
  { name: "Car Replacement Fund", current: 2000, target: 8000, status: "Behind Schedule", iconBg: "bg-emerald-50" },
];

const TXS = [
  { type: "Income", who: "Andrew Forbist", date: "2028-09-01 09:00 AM", amount: +500, note: "Monthly contribution to fund" },
  { type: "Income", who: "Sarah Connors", date: "2028-09-01 10:15 AM", amount: +500, note: "Monthly contribution to fund" },
  { type: "Income", who: "Mike Johnson", date: "2028-09-01 11:30 AM", amount: +500, note: "Monthly contribution to fund" },
  { type: "Withdraw", who: "Andrew Forbist", date: "2028-07-15 02:00 PM", amount: -200, note: "Used for urgent travel booking" },
];

function KPI() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card className="rounded-2xl">
        <CardContent className="p-5">
          <div className="text-sm text-slate-500">Total Savings</div>
          <div className="mt-1 flex items-end gap-2">
            <div className="text-3xl font-extrabold">$47,600</div>
            <Badge className="rounded-full bg-emerald-50 text-emerald-700">+4.2%</Badge>
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-2xl">
        <CardContent className="p-5">
          <div className="text-sm text-slate-500">Total Target</div>
          <div className="mt-1 flex items-end gap-2">
            <div className="text-3xl font-extrabold">$83,000</div>
            <Badge className="rounded-full bg-rose-50 text-rose-700">-2.0%</Badge>
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-2xl">
        <CardContent className="p-5">
          <div className="text-sm text-slate-500">Total Plans</div>
          <div className="mt-1 flex items-end gap-2">
            <div className="text-3xl font-extrabold">27</div>
            <Badge className="rounded-full bg-emerald-50 text-emerald-700">+8.2%</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PlansList() {
  return (
    <Card className="rounded-2xl h-full">
      <CardContent className="p-5">
        <div className="text-sm text-slate-600">Saving Plans</div>
        <div className="mt-4 space-y-4">
          {PLANS.map((p) => {
            const pct = Math.round((p.current / p.target) * 100);
            const statusColor =
              p.status === "Completed"
                ? "text-emerald-700 bg-emerald-50"
                : p.status === "Behind Schedule"
                ? "text-amber-700 bg-amber-50"
                : "text-emerald-700 bg-emerald-50";
            return (
              <div key={p.name} className="rounded-2xl border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`size-9 rounded-xl grid place-items-center ${p.iconBg} text-emerald-600`}>
                      <PiggyBank className="size-5" />
                    </span>
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="text-xs text-slate-500">
                        ${p.current.toLocaleString()} / ${p.target.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-700">{pct}%</div>
                    <Badge className={`rounded-full ${statusColor}`}>{p.status}</Badge>
                  </div>
                </div>
                <Progress value={pct} className="mt-3 h-2 rounded-full bg-muted" />
              </div>
            );
          })}
          <Button variant="outline" className="w-full rounded-xl justify-center gap-2">
            <Plus className="size-4" /> Add Plan
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function SelectedPlan() {
  const current = 3000;
  const target = 5000;
  const pct = Math.round((current / target) * 100);
  return (
    <Card className="rounded-2xl h-full">
      <CardContent className="p-5 space-y-4">
        <div className="text-sm text-slate-600">Vacation Fund</div>
        <div className="text-3xl font-extrabold">${current.toLocaleString()}<span className="text-slate-500 text-base">/{target.toLocaleString()}</span></div>
        <div className="rounded-xl bg-emerald-50 p-2">
          <div className="rounded-lg bg-white overflow-hidden">
            <div className="h-6 bg-slate-800" style={{ width: `${(current / target) * 100}%` }} />
          </div>
          <div className="mt-2 text-sm text-slate-600 flex items-center justify-between">
            <span>In Progress</span>
            <span className="font-semibold">{pct}%</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2"><Users className="size-4 text-slate-500" /> Andrew Forbist</div>
          <div className="flex items-center gap-2"><Users className="size-4 text-slate-500" /> Sarah Connors</div>
          <div className="flex items-center gap-2"><Users className="size-4 text-slate-500" /> Mike Johnson</div>
          <div className="flex items-center gap-2"><CalendarDays className="size-4 text-slate-500" /> 31 December, 2028</div>
          <div className="flex items-center gap-2"><Timer className="size-4 text-slate-500" /> 95 days</div>
        </div>
      </CardContent>
    </Card>
  );
}

function SavingTips() {
  return (
    <Card className="rounded-2xl h-full">
      <CardContent className="p-5">
        <div className="text-sm text-slate-600">Saving Tips</div>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          <li>• Mission: Save $21 per day for 95 days to meet goal.</li>
          <li>• Cut unnecessary subscriptions; save more.</li>
          <li>• Skip eating out twice a week.</li>
          <li>• Automate savings from paycheck.</li>
        </ul>
      </CardContent>
    </Card>
  );
}

function BalanceChart() {
  return (
    <Card className="rounded-2xl h-full">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">Balance</div>
          <Badge variant="outline" className="rounded-full">This Year</Badge>
        </div>
        <div className="mt-4 h-40 rounded-xl bg-muted relative">
          <svg viewBox="0 0 100 40" className="absolute inset-0 w-full h-full">
            <polyline fill="none" stroke="#84cc16" strokeWidth="2" points="0,30 10,25 20,18 30,22 40,16 50,20 60,12 70,18 80,15 90,10 100,14" />
            <circle cx="60" cy="12" r="2.5" fill="#0f172a" />
            <text x="58" y="5" fontSize="4" fill="#0f172a">$3,875</text>
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}

function Transactions() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">Transactions</div>
          <Badge variant="outline" className="rounded-full">This Month</Badge>
        </div>
        <div className="mt-3 rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted text-slate-500">
              <tr>
                <th className="text-left p-3">Transaction Type</th>
                <th className="text-left p-3">Date & Time</th>
                <th className="text-left p-3">Amount</th>
                <th className="text-left p-3">Brief Note</th>
              </tr>
            </thead>
            <tbody>
              {TXS.map((t, idx) => (
                <tr key={idx} className="border-t">
                  <td className="p-3">
                    <div className="font-medium text-slate-800">{t.type}</div>
                    <div className="text-xs text-slate-500">— {t.who}</div>
                  </td>
                  <td className="p-3 text-slate-600">{t.date}</td>
                  <td className={`p-3 font-semibold ${t.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                    {t.amount >= 0 ? "+" : "-"}${Math.abs(t.amount).toLocaleString()}
                  </td>
                  <td className="p-3 text-slate-600">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SavingPlansPage() {
  return (
    <>
      <Header />
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold">Saving Plans</h2>
        <KPI />
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="space-y-6">
            <PlansList />
          </div>
          <div className="xl:col-span-2 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <SelectedPlan />
              </div>
              <SavingTips />
            </div>
            <BalanceChart />
            <Transactions />
          </div>
        </div>
      </div>
    </>
  );
}