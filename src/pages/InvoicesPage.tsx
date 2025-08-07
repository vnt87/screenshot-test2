import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Calendar, Download, Plus, Search, Filter } from "lucide-react";

type InvoiceStatus = "Paid" | "Unpaid" | "Pending" | "Overdue";

type Invoice = {
  id: string;
  name: string;
  total: number;
  date: string;
  time: string;
  status: InvoiceStatus;
};

const MOCK: Invoice[] = [
  { id: "INV-281005-001", name: "Monthly Rent Payment", total: 1200, date: "October 01, 2028", time: "08:30 AM", status: "Pending" },
  { id: "INV-281005-002", name: "Gym Membership Renewal", total: 60, date: "October 05, 2028", time: "09:45 AM", status: "Overdue" },
  { id: "INV-281005-003", name: "Cable and Internet Service", total: 150, date: "October 10, 2028", time: "07:25 AM", status: "Paid" },
  { id: "INV-281005-004", name: "Electric Bill", total: 90, date: "October 15, 2028", time: "01:15 PM", status: "Pending" },
  { id: "INV-281005-005", name: "Credit Card Bill", total: 450, date: "October 20, 2028", time: "09:00 AM", status: "Paid" },
  { id: "INV-281005-006", name: "Car Insurance Premium", total: 220, date: "October 25, 2028", time: "10:30 AM", status: "Unpaid" },
  { id: "INV-281005-007", name: "Online Learning Subscription", total: 300, date: "November 01, 2028", time: "12:10 PM", status: "Overdue" },
  { id: "INV-281005-008", name: "Mobile Phone Service", total: 85, date: "November 05, 2028", time: "02:40 PM", status: "Unpaid" },
  { id: "INV-281005-009", name: "Annual Software Subscription", total: 120, date: "November 10, 2028", time: "08:30 AM", status: "Paid" },
  { id: "INV-281005-010", name: "Health Insurance Premium", total: 320, date: "November 15, 2028", time: "11:30 AM", status: "Unpaid" },
  { id: "INV-281005-011", name: "Holiday Travel Booking", total: 2500, date: "November 20, 2028", time: "05:30 PM", status: "Pending" },
];

type Stat = { label: string; value: number; delta: string; positive?: boolean };
function StatCard({ label, value, delta, positive }: Stat) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="text-xs text-slate-500">{label}</div>
        <div className="mt-1 text-2xl font-extrabold">${value.toLocaleString()}</div>
        <div className={`mt-1 inline-flex items-center text-xs px-2 py-0.5 rounded-full ${positive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
          {delta}
        </div>
        <div className="text-xs text-slate-500 mt-1">vs last month</div>
      </CardContent>
    </Card>
  );
}

const TABS = ["All", "Paid", "Unpaid", "Overdue"] as const;
type TabKey = typeof TABS[number];

export default function InvoicesPage() {
  const [active, setActive] = useState<TabKey>("All");
  const [search, setSearch] = useState("");
  const [dateRange] = useState("1-30 September 2024");

  const stats = useMemo(
    () => ({
      total: 138500,
      paid: 97400,
      unpaid: 41100,
    }),
    []
  );

  const filtered = useMemo(() => {
    return MOCK.filter((i) => {
      const bySearch = !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.id.includes(search);
      const byTab =
        active === "All" ? true : i.status.toLowerCase() === active.toLowerCase();
      return bySearch && byTab;
    });
  }, [active, search]);

  return (
    <>
      <Header />
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold">Invoices</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <StatCard label="Total Invoices" value={stats.total} delta="+2.0%" positive />
          <StatCard label="Paid Invoices" value={stats.paid} delta="+2.7%" positive />
          <StatCard label="Unpaid Invoices" value={stats.unpaid} delta="-1.9%" />
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex items-center gap-2">
                {TABS.map((t) => (
                  <Button
                    key={t}
                    variant={active === t ? "default" : "outline"}
                    className={`rounded-full h-8 ${active === t ? "bg-emerald-600 hover:bg-emerald-700" : ""}`}
                    onClick={() => setActive(t)}
                  >
                    {t}
                  </Button>
                ))}
              </div>

              <div className="flex-1" />

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search invoice"
                    className="pl-9 rounded-xl w-64"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                </div>
                <Button variant="outline" className="rounded-xl gap-2">
                  <Filter className="size-4" /> Filter
                </Button>
                <Button variant="outline" className="rounded-xl gap-2">
                  <Calendar className="size-4" /> {dateRange}
                </Button>
                <Button className="rounded-xl bg-emerald-600 hover:bg-emerald-700 gap-2">
                  <Plus className="size-4" /> Add Invoice
                </Button>
                <Button variant="outline" className="rounded-xl gap-2">
                  <Download className="size-4" /> Export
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
                        <span>Invoice Name</span>
                      </div>
                    </th>
                    <th className="text-left p-3">Invoice ID</th>
                    <th className="text-left p-3">Total Amount</th>
                    <th className="text-left p-3">Date & Time</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((i) => (
                    <tr key={i.id} className="border-t">
                      <td className="p-3">
                        <div className="font-medium text-slate-800">{i.name}</div>
                      </td>
                      <td className="p-3 text-slate-600">{i.id}</td>
                      <td className="p-3 text-slate-800 font-semibold">${i.total.toLocaleString()}</td>
                      <td className="p-3 text-slate-600">
                        {i.date} <span className="text-xs text-slate-500">{i.time}</span>
                      </td>
                      <td className="p-3">
                        <Badge className={badgeClass(i.status)}>{i.status}</Badge>
                      </td>
                      <td className="p-3 text-right text-slate-400">...</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between p-3 text-sm text-slate-600 border-t">
              <div>
                Showing <span className="font-medium">{Math.min(11, filtered.length)}</span> of{" "}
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

function badgeClass(status: InvoiceStatus) {
  switch (status) {
    case "Paid":
      return "rounded-full bg-emerald-50 text-emerald-700";
    case "Pending":
      return "rounded-full bg-amber-50 text-amber-700";
    case "Overdue":
      return "rounded-full bg-rose-50 text-rose-700";
    case "Unpaid":
    default:
      return "rounded-full bg-slate-100 text-slate-700";
  }
}