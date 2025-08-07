import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Download, Calendar, ChevronDown, Search } from "lucide-react";

type TxStatus = "Completed" | "Pending";
type Tx = {
  id: string;
  name: string;
  category: string;
  account: string;
  date: string; // ISO for filtering; also show friendly text
  time: string;
  amount: number; // positive for income, negative for expense
  note: string;
  status: TxStatus;
};

const MOCK: Tx[] = [
  { id: "4567890135", name: "Bonus Payment", category: "Income", account: "Platinum Plus Visa", date: "2024-09-25", time: "11:00 AM", amount: 5000, note: "Annual performance bonus", status: "Completed" },
  { id: "4567890136", name: "Stock Dividends", category: "Investments", account: "Freedom Unlimited Mastercard", date: "2024-09-24", time: "09:00 AM", amount: 3000, note: "Quarterly stock dividend", status: "Completed" },
  { id: "4567890123", name: "Comcast Bill Payment", category: "Utilities", account: "Platinum Plus Visa", date: "2024-09-24", time: "10:30 AM", amount: -150, note: "Monthly internet and TV bill", status: "Completed" },
  { id: "4567890137", name: "Freelance Project", category: "Income", account: "Platinum Plus Visa", date: "2024-09-23", time: "01:30 PM", amount: 1200, note: "Payment for freelance design work", status: "Completed" },
  { id: "4567890124", name: "Amazon Purchase", category: "Food & Dining", account: "Freedom Unlimited Mastercard", date: "2024-09-23", time: "03:45 PM", amount: -80.95, note: "Purchased kitchen appliances", status: "Completed" },
  { id: "567890123", name: "Gym Membership", category: "Healthcare", account: "Platinum Plus Visa", date: "2024-09-22", time: "07:00 AM", amount: -45, note: "Monthly gym fee for health", status: "Pending" },
  { id: "4567890138", name: "Rental Income", category: "Real Estate", account: "Freedom Unlimited Mastercard", date: "2024-09-22", time: "08:00 AM", amount: 2500, note: "Monthly rent from property", status: "Completed" },
  { id: "4567890126", name: "State Farm Insurance", category: "Investments", account: "Freedom Unlimited Mastercard", date: "2024-09-21", time: "02:15 PM", amount: -125, note: "Car insurance premium investment", status: "Completed" },
  { id: "4567890127", name: "Verizon Bill", category: "Utilities", account: "Platinum Plus Visa", date: "2024-09-20", time: "11:00 AM", amount: -60, note: "Mobile phone bill", status: "Pending" },
  { id: "4567890128", name: "Electricity Bill", category: "Utilities", account: "Freedom Unlimited Mastercard", date: "2024-09-19", time: "08:20 AM", amount: -70, note: "Home electricity bill", status: "Completed" },
  { id: "4567890129", name: "Netflix Subscription", category: "Entertainment", account: "Platinum Plus Visa", date: "2024-09-18", time: "05:45 PM", amount: -17.99, note: "Monthly entertainment subscription", status: "Completed" },
  { id: "4567890130", name: "Flight Booking", category: "Travel", account: "Elite Traveler Mastercard", date: "2024-09-17", time: "09:30 AM", amount: -350, note: "Business trip expense", status: "Pending" },
];

const CATEGORIES = ["All Category", "Income", "Investments", "Utilities", "Food & Dining", "Healthcare", "Real Estate", "Entertainment", "Travel"];
const ACCOUNTS = ["All Account", "Platinum Plus Visa", "Freedom Unlimited Mastercard", "Elite Traveler Mastercard"];

function formatMoney(n: number) {
  const sign = n >= 0 ? "+" : "-";
  return `${sign}$${Math.abs(n).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
}

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [account, setAccount] = useState(ACCOUNTS[0]);
  const [dateRange] = useState("1-30 September 2024");

  const filtered = useMemo(() => {
    return MOCK.filter((t) => {
      const bySearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.id.includes(search) ||
        t.note.toLowerCase().includes(search.toLowerCase());
      const byCategory = category === "All Category" || t.category === category;
      const byAccount = account === "All Account" || t.account === account;
      // dateRange is not parsed in-depth for now; in real app parse and filter by t.date
      return bySearch && byCategory && byAccount;
    });
  }, [search, category, account]);

  return (
    <>
      <Header />
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold">Transactions</h2>

        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
              <div className="relative md:w-80">
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search transaction"
                  className="pl-9 rounded-xl"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
              </div>

              <div className="flex-1" />

              <div className="flex flex-wrap gap-2">
                <DropdownLike
                  label={category}
                  onCycle={() => {
                    const idx = CATEGORIES.indexOf(category);
                    setCategory(CATEGORIES[(idx + 1) % CATEGORIES.length]);
                  }}
                />
                <DropdownLike
                  label={account}
                  onCycle={() => {
                    const idx = ACCOUNTS.indexOf(account);
                    setAccount(ACCOUNTS[(idx + 1) % ACCOUNTS.length]);
                  }}
                />
                <Button variant="outline" className="rounded-xl">
                  <Calendar className="mr-2 size-4" />
                  {dateRange}
                </Button>
                <Button className="rounded-xl bg-emerald-600 hover:bg-emerald-700">
                  <Download className="mr-2 size-4" />
                  Download
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="min-w-[800px] w-full">
                <thead>
                  <tr className="bg-muted/60">
                    <th className="text-left p-3">
                      <div className="inline-flex items-center gap-2">
                        <input type="checkbox" className="accent-emerald-600" />
                        <span>Transaction Name</span>
                      </div>
                    </th>
                    <th className="text-left p-3">Account</th>
                    <th className="text-left p-3">Transaction ID</th>
                    <th className="text-left p-3">Date & Time</th>
                    <th className="text-left p-3">Amount</th>
                    <th className="text-left p-3">Note</th>
                    <th className="text-left p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((t) => (
                    <tr key={t.id} className="border-t">
                      <td className="p-3">
                        <div className="font-medium text-slate-800">{t.name}</div>
                        <div className="text-xs text-slate-500">{t.category}</div>
                      </td>
                      <td className="p-3 text-slate-600">{t.account}</td>
                      <td className="p-3 text-slate-600">{t.id}</td>
                      <td className="p-3 text-slate-600">
                        {t.date} <span className="text-xs text-slate-500">{t.time}</span>
                      </td>
                      <td className={`p-3 font-semibold ${t.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                        {formatMoney(t.amount)}
                      </td>
                      <td className="p-3 text-slate-600">{t.note}</td>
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

            <div className="flex items-center justify-between p-3 text-sm text-slate-600 border-t">
              <div>
                Showing <span className="font-medium">{Math.min(12, filtered.length)}</span> of{" "}
                <span className="font-medium">{filtered.length}</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((p) => (
                  <button
                    key={p}
                    className={`size-8 rounded-lg grid place-items-center ${
                      p === 1 ? "bg-emerald-600 text-white" : "bg-muted text-slate-700"
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button className="size-8 rounded-lg grid place-items-center bg-muted text-slate-700">{">"}</button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function DropdownLike({ label, onCycle }: { label: string; onCycle: () => void }) {
  return (
    <Button variant="outline" className="rounded-xl" onClick={onCycle}>
      {label} <ChevronDown className="ml-1 size-4" />
    </Button>
  );
}