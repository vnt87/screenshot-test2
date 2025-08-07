import { Card, CardContent } from "../ui/card.tsx";
import { Badge } from "../ui/badge.tsx";

const items = [
  { name: "Dividend Payout", category: "Investments", amount: 200, status: "Completed", sign: "+" },
  { name: "Grocery Shopping", category: "Food & Dining", amount: 154.2, status: "Completed", sign: "-" },
  { name: "Freelance Payment", category: "Income", amount: 850, status: "Completed", sign: "+" },
  { name: "Electricity Bill", category: "Utilities", amount: 120.75, status: "Completed", sign: "-" },
  { name: "Online Subscription", category: "Services", amount: 12.99, status: "Pending", sign: "-" },
];

export function RecentTransactions() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">Recent Transactions</div>
          <button className="text-sm bg-muted px-3 py-1.5 rounded-xl">This Month</button>
        </div>

        <div className="mt-4 rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted text-slate-500">
              <tr>
                <th className="text-left p-3">Transaction Name</th>
                <th className="text-left p-3">Category</th>
                <th className="text-left p-3">Amount</th>
                <th className="text-left p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t.name} className="border-t">
                  <td className="p-3 font-medium text-slate-800">{t.name}</td>
                  <td className="p-3 text-slate-600" dangerouslySetInnerHTML={{ __html: t.category }} />
                  <td className={`p-3 font-semibold ${t.sign === "+" ? "text-emerald-600" : "text-rose-600"}`}>
                    {t.sign}${t.amount.toLocaleString()}
                  </td>
                  <td className="p-3">
                    <Badge className={`rounded-full ${t.status === "Completed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                      {t.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}