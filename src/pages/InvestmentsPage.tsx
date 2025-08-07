import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Input } from "@/components/ui/input.tsx";
import { ChevronDown, Search } from "lucide-react";

type Watch = { symbol: string; name: string; value: number; change: number };
type AssetSplit = { label: string; pct: number; value: number; color: string };
type PortfolioRow = { symbol: string; name: string; date: string; price: number; change: number; current: number };

const WATCHLIST: Watch[] = [
  { symbol: "AMZN", name: "Amazon.com Inc.", value: 3204.5, change: -0.45 },
  { symbol: "GOOGL", name: "Alphabet Inc.", value: 2785.58, change: +1.15 },
  { symbol: "TWTR", name: "Twitter Inc.", value: 899.41, change: +2.30 },
  { symbol: "MSFT", name: "Microsoft Corp.", value: 305.22, change: +0.85 },
  { symbol: "AAPL", name: "Apple Inc.", value: 145.3, change: +4.25 },
  { symbol: "SPOT", name: "Spotify", value: 112.5, change: -3.65 },
];

const ASSETS: AssetSplit[] = [
  { label: "Stocks", pct: 55, value: 275000, color: "text-emerald-600" },
  { label: "Bonds", pct: 20, value: 100000, color: "text-lime-600" },
  { label: "Real Estate", pct: 15, value: 75000, color: "text-emerald-400" },
  { label: "Mutual Funds", pct: 10, value: 50000, color: "text-slate-400" },
];

const PORTFOLIO: PortfolioRow[] = [
  { symbol: "AAPL", name: "Apple Inc.", date: "2028-01-15", price: 135.5, change: +10, current: 145.5 },
  { symbol: "MSFT", name: "Microsoft Corp.", date: "2028-02-20", price: 280, change: +25.22, current: 305.22 },
  { symbol: "AMZN", name: "Amazon.com Inc.", date: "2028-03-10", price: 3250, change: -45.5, current: 3204.5 },
  { symbol: "TWTR", name: "Twitter Inc.", date: "2028-04-05", price: 870, change: +29.41, current: 899.41 },
  { symbol: "GOOGL", name: "Alphabet Inc.", date: "2028-05-08", price: 2700, change: +85.58, current: 2785.58 },
  { symbol: "SPOT", name: "Spotify", date: "2028-05-15", price: 110.8, change: +65.85, current: 176.65 },
];

export default function InvestmentsPage() {
  const [range1, setRange1] = useState("Last 10 Months");
  const [range2, setRange2] = useState("Last 8 Years");
  const [portfolioRange, setPortfolioRange] = useState("This Month");
  const [search, setSearch] = useState("");

  const totalValue = 349256.45;
  const totalAssets = 500000;
  const profits = 68315;

  const filteredWatch = useMemo(
    () => WATCHLIST.filter((w) => !search || w.symbol.toLowerCase().includes(search.toLowerCase()) || w.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const filteredPortfolio = useMemo(
    () => PORTFOLIO.filter((r) => !search || r.symbol.toLowerCase().includes(search.toLowerCase()) || r.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  return (
    <>
      <Header />
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-extrabold">Investments</h2>
          <div className="ml-auto relative">
            <Input placeholder="Search placeholder" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 w-64 rounded-xl" />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            {/* Portfolio Value */}
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-600">Portfolio Value</div>
                    <div className="mt-1 flex items-end gap-2">
                      <div className="text-3xl font-extrabold">${totalValue.toLocaleString()}</div>
                      <Badge className="rounded-full bg-emerald-50 text-emerald-700">+5.64%</Badge>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">+${(19698.08).toLocaleString()} from last 10 months</div>
                  </div>
                  <Dropdown label={range1} onClick={() => setRange1(range1 === "Last 10 Months" ? "Last 6 Months" : "Last 10 Months")} />
                </div>

                <div className="mt-4 h-48 rounded-xl bg-muted relative">
                  <svg viewBox="0 0 100 40" className="absolute inset-0 w-full h-full">
                    <polyline fill="none" stroke="#10b981" strokeWidth="2" points="0,30 10,30 20,22 30,22 40,30 50,30 60,10 70,24 80,20 90,20 100,12" />
                    <circle cx="60" cy="10" r="2.5" fill="#0f172a" />
                    <text x="54" y="6" fontSize="4" fill="#0f172a">$31,675.05</text>
                  </svg>
                </div>
              </CardContent>
            </Card>

            {/* Watchlist and Assets */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-slate-600">Watchlist</div>
                    <Button variant="outline" className="rounded-full h-8 px-3">View All</Button>
                  </div>
                  <div className="mt-3 space-y-3">
                    {filteredWatch.map((w) => {
                      const positive = w.change >= 0;
                      return (
                        <div key={w.symbol} className="flex items-center justify-between">
                          <div>
                            <div className="font-semibold">{w.symbol}</div>
                            <div className="text-xs text-slate-500">{w.name}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">${w.value.toLocaleString()}</div>
                            <div className={`text-xs ${positive ? "text-emerald-600" : "text-rose-600"}`}>{positive ? "+" : ""}{w.change}%</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-slate-600">Assets</div>
                    <Dropdown label="Today" onClick={() => {}} />
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div className="col-span-1">
                      <div className="relative w-40 h-40 mx-auto">
                        <svg viewBox="0 0 36 36" className="w-full h-full">
                          <circle cx="18" cy="18" r="16" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                          {/* Segments */}
                          {[
                            { pct: 0.55, color: "#10b981" },
                            { pct: 0.20, color: "#84cc16" },
                            { pct: 0.15, color: "#34d399" },
                            { pct: 0.10, color: "#cbd5e1" },
                          ].reduce(
                            (acc, seg, idx) => {
                              const start = acc.offset;
                              const len = 2 * Math.PI * 16 * seg.pct;
                              acc.elems.push(
                                <circle
                                  key={idx}
                                  cx="18"
                                  cy="18"
                                  r="16"
                                  fill="none"
                                  stroke={seg.color}
                                  strokeWidth="4"
                                  strokeDasharray={`${len} ${2 * Math.PI * 16 - len}`}
                                  strokeDashoffset={-start}
                                  transform="rotate(-90 18 18)"
                                />
                              );
                              acc.offset += len;
                              return acc;
                            },
                            { offset: 0, elems: [] as React.ReactElement[] }
                          ).elems}
                        </svg>
                        <div className="absolute inset-0 grid place-items-center text-center">
                          <div>
                            <div className="text-xs text-slate-500">Total Assets</div>
                            <div className="text-xl font-extrabold">${totalAssets.toLocaleString()}</div>
                            <div className="text-xs text-emerald-700">+5% compared to last year</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-span-2 grid grid-cols-1 gap-2 content-center">
                      {ASSETS.map((a) => (
                        <div key={a.label} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className={`size-2 rounded-full ${a.color.replace("text", "bg")}`} />
                            <div className="text-slate-700">{a.label}</div>
                          </div>
                          <div className="text-slate-700">{a.pct}%</div>
                          <div className="text-slate-500">${a.value.toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-600">Profits</div>
                    <div className="mt-1 flex items-end gap-2">
                      <div className="text-3xl font-extrabold">${profits.toLocaleString()}</div>
                      <Badge className="rounded-full bg-emerald-50 text-emerald-700">+1.78%</Badge>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">+${(1216).toLocaleString()} from last year</div>
                  </div>
                  <Dropdown label={range2} onClick={() => setRange2(range2 === "Last 8 Years" ? "Last 5 Years" : "Last 8 Years")} />
                </div>

                <div className="mt-4 h-40 rounded-xl bg-muted relative p-3">
                  {/* Simple stacked bars */}
                  <div className="flex items-end h-full gap-3">
                    {[5888.55, 6511.5, 5308.45, 7432.15, 7683.3, 8294.0, 8036.3, 10780.4].map((v, idx) => {
                      const h = 20 + (idx * 8);
                      return (
                        <div key={idx} className="w-6 grid grid-rows-4 gap-0.5 items-end">
                          <div className="h-1 bg-slate-300 rounded"></div>
                          <div className="h-2 bg-emerald-300 rounded"></div>
                          <div className="h-2 bg-lime-400 rounded"></div>
                          <div className="rounded bg-emerald-600" style={{ height: `${h}px` }}></div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-600">My Portfolio</div>
                  <Dropdown label={portfolioRange} onClick={() => setPortfolioRange(portfolioRange === "This Month" ? "Last Month" : "This Month")} />
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="min-w-[700px] w-full">
                    <thead>
                      <tr className="bg-muted/60">
                        <th className="text-left p-3">Stock Symbol</th>
                        <th className="text-left p-3">Invest Date</th>
                        <th className="text-left p-3">Price</th>
                        <th className="text-left p-3">Change</th>
                        <th className="text-left p-3">Current Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPortfolio.map((r) => (
                        <tr key={r.symbol} className="border-t">
                          <td className="p-3">
                            <div className="font-medium text-slate-800">{r.symbol}</div>
                            <div className="text-xs text-slate-500">{r.name}</div>
                          </td>
                          <td className="p-3 text-slate-600">{r.date}</td>
                          <td className="p-3 text-slate-600">${r.price.toLocaleString()}</td>
                          <td className={`p-3 font-semibold ${r.change >= 0 ? "text-emerald-600" : "text-rose-600"}`}>{r.change >= 0 ? "+" : ""}{r.change}</td>
                          <td className="p-3 text-slate-800 font-semibold">${r.current.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}

function Dropdown({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button variant="outline" className="rounded-xl h-8 gap-1" onClick={onClick}>
      {label} <ChevronDown className="size-4 ml-1" />
    </Button>
  );
}