import { Card, CardContent } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { CreditCard, Plus, Send, Wallet, Ellipsis } from "lucide-react";
import { Header } from "@/components/layout/Header.tsx";

function CardsList() {
  const cards = [
    { name: "Platinum Plus Visa", balance: 415000, type: "Debit", last4: "9967", exp: "12/29", cvv: "313", color: "bg-emerald-50", dark: false },
    { name: "Freedom Unlimited Mastercard", balance: 532000, type: "Credit", last4: "5487", exp: "05/25", cvv: "411", color: "bg-emerald-700 text-white", dark: true },
    { name: "Elite Traveler Mastercard", balance: 430000, type: "Credit", last4: "3321", exp: "08/29", cvv: "672", color: "bg-slate-50", dark: false }
  ];

  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">My Cards</div>
          <Button size="sm" variant="outline" className="rounded-full">
            <Plus className="size-4 mr-1" /> Add
          </Button>
        </div>

        <div className="mt-4 space-y-3">
          {cards.map((c) => (
            <div key={c.name} className={`rounded-2xl p-4 ${c.color}`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className={`text-xs ${c.dark ? "text-emerald-200" : "text-slate-500"}`}>{c.name}</div>
                  <div className="mt-1 text-3xl font-extrabold">${c.balance.toLocaleString()}</div>
                </div>
                <div className={`text-right ${c.dark ? "text-emerald-100" : "text-slate-500"}`}>
                  <div className="uppercase tracking-wider text-xs">VISA</div>
                  <div className="text-sm">{c.type}</div>
                </div>
              </div>
              <div className={`mt-4 grid grid-cols-3 text-xs ${c.dark ? "text-emerald-100" : "text-slate-600"}`}>
                <div>
                  <div className="opacity-70">Card Number</div>
                  <div>•••• •••• •••• {c.last4}</div>
                </div>
                <div>
                  <div className="opacity-70">EXP</div>
                  <div>{c.exp}</div>
                </div>
                <div>
                  <div className="opacity-70">CVV</div>
                  <div>{c.cvv}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function CardActions() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4">
        <div className="grid grid-cols-3 gap-3">
          <Button variant="outline" className="rounded-xl justify-start gap-2">
            <Wallet className="size-4" /> Top Up
          </Button>
          <Button variant="outline" className="rounded-xl justify-start gap-2">
            <Send className="size-4" /> Transfer
          </Button>
          <Button variant="outline" className="rounded-xl justify-start gap-2">
            <CreditCard className="size-4" /> Payment
          </Button>
        </div>

        <Separator className="my-4" />

        <div className="space-y-2">
          <div className="text-sm">Card Number</div>
          <div className="rounded-xl border p-3 text-slate-700">5582 5574 8376 5487</div>
          <div className="grid grid-cols-3 gap-3 mt-2 text-sm">
            <div>
              <div className="text-slate-500">Expiry Date</div>
              <div className="font-medium">05/25</div>
            </div>
            <div>
              <div className="text-slate-500">CVC</div>
              <div className="font-medium">411</div>
            </div>
            <div>
              <div className="text-slate-500">Status</div>
              <Badge className="rounded-full bg-emerald-50 text-emerald-700">Active</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SpendingLimits() {
  const spent = 4500;
  const total = 10000;
  const pct = Math.round((spent / total) * 100);
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">Spending Limits</div>
          <button className="text-slate-500">
            <Ellipsis className="size-4" />
          </button>
        </div>
        <div className="mt-3">
          <Progress value={pct} className="h-3 rounded-full bg-muted [&>div]:bg-lime-500" />
          <div className="mt-2 text-sm text-slate-600">
            ${spent.toLocaleString()} <span className="opacity-70">spent of</span> ${total.toLocaleString()}
            <span className="ml-2 font-semibold text-slate-800">{pct}%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MiniCashflow() {
  // simple column chart placeholder
  const months = ["Jan","Mar","Apr","May","Jun","Jul","Aug"];
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">Cashflow</div>
          <Badge variant="outline" className="rounded-full">Last 6 Months</Badge>
        </div>
        <div className="mt-4 h-48 grid grid-cols-7 gap-3 items-end">
          {months.map((m, i) => (
            <div key={m} className="flex flex-col items-center gap-2">
              <div className="w-6 grid grid-rows-2 gap-1">
                <div className="rounded-md bg-emerald-400 h-[calc(20%+20px)]" />
                <div className="rounded-md bg-slate-700/70 h-[calc(40%+10px)]" />
              </div>
              <div className="text-[10px] text-slate-500">{m}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-500" /> Income</span>
          <span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-slate-700" /> Expense</span>
        </div>
      </CardContent>
    </Card>
  );
}

const txs = [
  { name: "Book Royalties", category: "Income", id: "4567890139", date: "2028-09-25 11:00 AM", amount: +400, note: "Royalties from published book", status: "Completed" },
  { name: "Comcast Bill Payment", category: "Utilities", id: "4567890123", date: "2028-09-24 10:30 AM", amount: -150, note: "Monthly internet and TV bill", status: "Completed" },
  { name: "Consulting Fee", category: "Services", id: "4567890140", date: "2028-09-24 02:00 PM", amount: +1500, note: "Payment for consulting services", status: "Completed" },
  { name: "Amazon Purchase", category: "Food & Dining", id: "4567890124", date: "2028-09-23 03:45 PM", amount: -80.95, note: "Purchased kitchen appliances", status: "Completed" },
  { name: "Gym Membership", category: "Healthcare", id: "4567890125", date: "2028-09-22 07:00 AM", amount: -45, note: "Monthly gym fee for health", status: "Completed" },
  { name: "Electricity Bill", category: "Utilities", id: "4567890128", date: "2028-09-19 08:20 AM", amount: -70, note: "Home electricity bill", status: "Pending" },
];

function TransactionsTable() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">Transactions</div>
          <Badge variant="outline" className="rounded-full">This Month</Badge>
        </div>

        <div className="mt-3 rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted text-slate-500">
              <tr>
                <th className="text-left p-3">Transaction Name</th>
                <th className="text-left p-3">Transaction ID</th>
                <th className="text-left p-3">Date & Time</th>
                <th className="text-left p-3">Amount</th>
                <th className="text-left p-3">Note</th>
                <th className="text-left p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {txs.map((t) => (
                <tr key={t.id} className="border-t">
                  <td className="p-3 font-medium text-slate-800" dangerouslySetInnerHTML={{ __html: `${t.name}<div class='text-xs text-slate-500'>${t.category}</div>` }} />
                  <td className="p-3 text-slate-600">{t.id}</td>
                  <td className="p-3 text-slate-600">{t.date}</td>
                  <td className={`p-3 font-semibold ${t.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                    {t.amount >= 0 ? "+" : "-"}${Math.abs(t.amount).toLocaleString()}
                  </td>
                  <td className="p-3 text-slate-600">{t.note}</td>
                  <td className="p-3">
                    <Badge className={`rounded-full ${t.status === "Completed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{t.status}</Badge>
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

export default function CardsPage() {
  return (
    <>
      <Header />
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold">Cards</h2>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-1 space-y-6">
            <CardsList />
          </div>
          <div className="xl:col-span-2 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <CardActions />
                <MiniCashflow />
              </div>
              <SpendingLimits />
            </div>
            <TransactionsTable />
          </div>
        </div>
      </div>
    </>
  );
}