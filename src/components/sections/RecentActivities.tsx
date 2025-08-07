import { Card, CardContent } from "../ui/card.tsx";
import { CheckCircle2, Wallet, Smartphone, RefreshCcw } from "lucide-react";

const items = [
  { time: "11:45 AM", text: "Reviewed alerts for low balance", icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50" },
  { time: "09:22 AM", text: "Checked account balance", icon: Wallet, color: "text-emerald-600 bg-emerald-50" },
  { time: "07:15 AM", text: "Logged in from mobile device", icon: Smartphone, color: "text-emerald-600 bg-emerald-50" },
  { time: "05:50 PM", text: "Scheduled a recurring utility payment", icon: RefreshCcw, color: "text-slate-700 bg-slate-50" },
];

export function RecentActivities() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">Recent Activities</div>
          <button className="text-slate-500">...</button>
        </div>

        <ul className="mt-4 space-y-3">
          {items.map((a) => (
            <li key={a.text} className="flex items-center gap-3">
              <span className={`size-8 rounded-full grid place-items-center ${a.color}`}>
                <a.icon className="size-4" />
              </span>
              <div>
                <div className="text-sm">{a.text}</div>
                <div className="text-xs text-slate-500">{a.time}</div>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}