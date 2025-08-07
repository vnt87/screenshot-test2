import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Filter, ChevronDown, Plus, Search } from "lucide-react";
import { Link } from "react-router-dom";

type Promo = {
  id: string;
  title: string;
  description: string;
  dateLabel: string; // e.g., "Valid From", "End Date"
  dateValue: string; // e.g., "Oct 1, 2028"
  category: "Credit" | "Referral" | "Investment" | "Mortgage" | "Savings" | "Travel" | "Auto" | "Shopping" | "Retirement" | "Insurance" | "Tax" | "Fitness";
  image: string;
};

const PROMOS: Promo[] = [
  {
    id: "p1",
    title: "Exclusive Credit Card Offer",
    description: "Apply for our new Platinum Rewards Card and enjoy a 0% introductory APR for the first 18 months.",
    dateLabel: "Valid From",
    dateValue: "Oct 1, 2028",
    category: "Credit",
    image: "https://images.unsplash.com/photo-1599059814795-9e2c3e3b01c1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p2",
    title: "Referral Bonus Boost",
    description: "Refer a friend to join Coinest and both receive a $50 bonus when they sign up and make their first deposit.",
    dateLabel: "Valid Through",
    dateValue: "Nov 24, 2028",
    category: "Referral",
    image: "https://images.unsplash.com/photo-1580537226479-5e2d1a6a8ad3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p3",
    title: "Investment Account Bonus",
    description: "Open an investment account with us and get a $100 bonus when you deposit $5,000 within the first 30 days.",
    dateLabel: "Start Date",
    dateValue: "Oct 10, 2028",
    category: "Investment",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p4",
    title: "Mortgage Refinancing Deal",
    description: "Refinance your mortgage with us and get $500 off closing costs plus an exclusive low rate.",
    dateLabel: "Offer Ends",
    dateValue: "Dec 31, 2028",
    category: "Mortgage",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p5",
    title: "High-Yield Savings Account",
    description: "Open a high-yield savings account today and earn an APY of 2.5% on your deposits.",
    dateLabel: "Offer Available",
    dateValue: "Starting Oct 15, 2028",
    category: "Savings",
    image: "https://images.unsplash.com/photo-1567427013953-2180f0a6d914?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p6",
    title: "Travel Rewards Special",
    description: "Book your next trip through our portal and earn triple points on all travel-related purchases.",
    dateLabel: "Promotion Runs",
    dateValue: "Nov 1 - Nov 30, 2028",
    category: "Travel",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p7",
    title: "Auto Loan Discount",
    description: "Get a 0.5% rate reduction on auto loans when you apply this month.",
    dateLabel: "End Date",
    dateValue: "Oct 31, 2028",
    category: "Auto",
    image: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p8",
    title: "Cash Back Shopping Event",
    description: "Earn 5% cash back on all purchases at select retailers this weekend only.",
    dateLabel: "Event Date",
    dateValue: "Oct 5–7, 2028",
    category: "Shopping",
    image: "https://images.unsplash.com/photo-1542623024-a797a755b8bd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p9",
    title: "Retirement Planning Bonus",
    description: "Schedule a free consultation for retirement planning and receive a personalized investment strategy.",
    dateLabel: "Available Until",
    dateValue: "Dec 15, 2028",
    category: "Retirement",
    image: "https://images.unsplash.com/photo-1523246191915-7819c5009f4f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p10",
    title: "Insurance Discount Offer",
    description: "Bundle home and auto insurance and save up to 20% on your premiums.",
    dateLabel: "Valid From",
    dateValue: "Nov 15, 2028",
    category: "Insurance",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p11",
    title: "Tax Preparation Services",
    description: "Use our professional tax filing services and get 15% off your tax preparation fees.",
    dateLabel: "Service Available",
    dateValue: "Jan 1 - Apr 15, 2029",
    category: "Tax",
    image: "https://images.unsplash.com/photo-1586486855514-c3e3b66c5d5b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p12",
    title: "Fitness Membership Rebate",
    description: "Join a participating gym and get up to $200 back as part of our wellness incentive program.",
    dateLabel: "Rebate Valid",
    dateValue: "Jan 1 - Mar 31, 2029",
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=1200&auto=format&fit=crop",
  },
];

const SORTS = ["Newest", "Title A-Z", "Title Z-A"] as const;
type SortKey = typeof SORTS[number];

export default function PromosPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Promo["category"] | "All">("All");
  const [sortBy, setSortBy] = useState<SortKey>("Newest");

  const filtered = useMemo(() => {
    const base = PROMOS.filter(
      (p) =>
        (filter === "All" || p.category === filter) &&
        (!query ||
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()))
    );

    const arr = [...base];
    switch (sortBy) {
      case "Title A-Z":
        arr.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "Title Z-A":
        arr.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "Newest":
      default:
        // keep the defined order
        break;
    }
    return arr;
  }, [query, filter, sortBy]);

  return (
    <>
      <Header />
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-extrabold">Promos</h2>
          <div className="ml-auto relative">
            <Input
              placeholder="Search promo"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9 w-64 rounded-xl"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          </div>
          <Button variant="outline" className="rounded-xl gap-2" onClick={() => setFilter(filter === "All" ? "Savings" : "All")}>
            <Filter className="size-4" /> Filter
          </Button>
          <DropdownLike label={`Sort By: ${sortBy}`} onClick={() => {
            const idx = SORTS.indexOf(sortBy);
            setSortBy(SORTS[(idx + 1) % SORTS.length]);
          }} />
          <Button className="rounded-xl bg-emerald-600 hover:bg-emerald-700 gap-2">
            <Plus className="size-4" /> Add Promo
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <Link key={p.id} to={`/promos/${p.id}`} className="block">
              <Card className="overflow-hidden hover:bg-muted transition-colors">
                <CardContent className="p-0">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-lg font-semibold leading-snug">{p.title}</div>
                      <Badge variant="outline" className="rounded-full">{p.category}</Badge>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
                    <div className="text-xs text-slate-500">
                      {p.dateLabel}: <span className="font-medium text-slate-700">{p.dateValue}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

function DropdownLike({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button variant="outline" className="rounded-xl gap-1" onClick={onClick}>
      {label} <ChevronDown className="size-4 ml-1" />
    </Button>
  );
}