import { useMemo, useState } from "react";

type Tag = typeof TAGS[number];
import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { ScrollArea } from "@/components/ui/scroll-area.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import { ChevronDown, MoreHorizontal, Search } from "lucide-react";

type Article = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  image: string;
  trendingTag?: string;
};

const TAGS = [
  "All",
  "Stock Market",
  "Cryptocurrency",
  "Tax Planning",
  "Real Estate Investment",
  "Retirement",
  "Sustainable Investing",
  "Investment Strategies",
] as const;

const FEATURED: Article[] = [
  {
    id: "a1",
    title: "Navigating Market Volatility in 2028",
    excerpt:
      "Explore expert strategies for safeguarding your portfolio against sudden market shifts.",
    category: "Investment Strategies",
    author: "Emily Watson",
    date: "Sep 25, 2028",
    image:
      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=1200&auto=format&fit=crop",
    trendingTag: "StockMarket",
  },
  {
    id: "a2",
    title: "The Future of Cryptocurrency Investments",
    excerpt:
      "An in-depth look at the emerging trends and potential pitfalls in the cryptocurrency market.",
    category: "Cryptocurrency",
    author: "Valentine Roze",
    date: "Sep 20, 2028",
    image:
      "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=1200&auto=format&fit=crop",
    trendingTag: "CryptoInvesting",
  },
];

const RECENT: Article[] = [
  {
    id: "a3",
    title: "The Impact of Global Events on Stock Markets",
    excerpt: "",
    category: "Stock Market",
    author: "Jessica Green",
    date: "Sep 22",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "a4",
    title: "Green Investing: Eco-Friendly Stocks to Watch",
    excerpt: "",
    category: "Sustainable Investing",
    author: "Alex Reed",
    date: "Sep 18",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "a5",
    title: "Retirement Planning: How Much Is Enough?",
    excerpt: "",
    category: "Retirement",
    author: "Linda Fisher",
    date: "Sep 10",
    image:
      "https://images.unsplash.com/photo-1508385082359-f38ae991e8f2?q=80&w=1200&auto=format&fit=crop",
  },
];

const POPULAR: Article[] = [
  {
    id: "a6",
    title: "Maximizing Returns in Real Estate",
    excerpt:
      "Learn how to identify lucrative opportunities in the ever-evolving real estate sector.",
    category: "Real Estate Investment",
    author: "Sarah Lee",
    date: "Aug 15, 2028",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    trendingTag: "RealEstate",
  },
  {
    id: "a7",
    title: "Effective Tax Strategies for Investors",
    excerpt:
      "Practical advice on optimizing your investment returns through strategic tax planning.",
    category: "Tax Planning",
    author: "Mark Thompson",
    date: "Aug 22, 2028",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
    trendingTag: "TaxSavings",
  },
];

const RECOMMENDED: Article[] = [
  {
    id: "a8",
    title: "Understanding Bond Markets",
    excerpt: "",
    category: "Bonds",
    author: "Editorial",
    date: "Sep 23, 2028",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "a9",
    title: "Personal Finance Management Tips",
    excerpt: "",
    category: "Personal Finance",
    author: "Editorial",
    date: "Sep 19, 2028",
    image:
      "https://images.unsplash.com/photo-1581091215367-59ab6dcef293?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "a10",
    title: "Innovations in Banking Technology",
    excerpt: "",
    category: "Fintech",
    author: "Editorial",
    date: "Sep 5, 2028",
    image:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "a11",
    title: "The Rise of Index Funds",
    excerpt: "",
    category: "Mutual Funds",
    author: "Editorial",
    date: "Sep 14, 2028",
    image:
      "https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function InsightsPage() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState<Tag>("All");

  const allArticles = useMemo(
    () => [...FEATURED, ...RECENT, ...POPULAR, ...RECOMMENDED],
    []
  );

  const filtered = useMemo(() => {
    const ql = q.toLowerCase();
    return allArticles.filter((a) => {
      const matchQ =
        !ql ||
        a.title.toLowerCase().includes(ql) ||
        a.excerpt.toLowerCase().includes(ql) ||
        a.category.toLowerCase().includes(ql) ||
        (a.trendingTag ?? "").toLowerCase().includes(ql);
      const matchTag = active === "All" || a.category === active;
      return matchQ && matchTag;
    });
  }, [q, active, allArticles]);

  const trending = [
    { tag: "#StockMarket", category: "Stock Market", count: 120 },
    { tag: "#CryptoInvesting", category: "Cryptocurrency", count: 80 },
    { tag: "#TaxSavings", category: "Tax Planning", count: 50 },
    { tag: "#RealEstate", category: "Real Estate Investment", count: 90 },
    { tag: "#RetirementPlanning", category: "Retirement", count: 60 },
    { tag: "#GreenInvesting", category: "Sustainable Investing", count: 40 },
  ];

  const topAuthors = [
    { name: "Emily Watson", followers: "5K", avatar: "https://i.pravatar.cc/80?img=1" },
    { name: "Valentine Roze", followers: "4.5K", avatar: "https://i.pravatar.cc/80?img=2" },
    { name: "Sarah Lee", followers: "4K", avatar: "https://i.pravatar.cc/80?img=3" },
    { name: "Mark Thompson", followers: "3.5K", avatar: "https://i.pravatar.cc/80?img=4" },
    { name: "Jessica Green", followers: "3K", avatar: "https://i.pravatar.cc/80?img=5" },
  ];

  return (
    <>
      <Header />
      <div className="space-y-6 px-4 sm:px-6">
        {/* Search + tags */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative w-full sm:max-w-xl">
            <Input
              placeholder="Search article you want"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="pl-9 rounded-xl"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          </div>
          <Button variant="outline" className="rounded-xl gap-2 self-start sm:self-auto">
            Filters <ChevronDown className="size-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`px-3 py-1.5 rounded-full text-sm border ${
                active === t
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white hover:bg-muted"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
          {/* Main column */}
          <div className="space-y-6">
            {/* Featured */}
            <section className="space-y-3">
              <div className="text-sm font-semibold text-slate-700">Featured Articles</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {FEATURED.map((a, idx) => (
                  <Card key={a.id} className={`overflow-hidden ${idx === 0 ? "md:col-span-2" : ""}`}>
                    <CardContent className="p-0">
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-slate-500">
                            {a.category} • {a.date}
                          </div>
                          <button className="p-1 rounded-lg hover:bg-muted">
                            <MoreHorizontal className="size-4 text-slate-500" />
                          </button>
                        </div>
                        <div className="text-lg font-semibold leading-snug">{a.title}</div>
                        <p className="text-sm text-slate-600 leading-relaxed">{a.excerpt}</p>
                        <div className="flex items-center gap-2">
                          <AvatarMini name={a.author} />
                          <div className="text-xs text-slate-600">{a.author}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Popular insights */}
            <section className="space-y-3">
              <div className="text-sm font-semibold text-slate-700">Popular Insights</div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {POPULAR.map((a) => (
                  <div key={a.id} className="rounded-2xl bg-white p-4 border flex gap-4 items-center">
                    <img src={a.image} alt={a.title} className="w-28 h-20 object-cover rounded-lg" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Badge variant="outline" className="rounded-full">{a.category}</Badge>
                        <span>•</span>
                        <span>{a.date}</span>
                      </div>
                      <div className="font-medium truncate">{a.title}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <AvatarMini name={a.author} />
                        <div className="text-xs text-slate-600">{a.author}</div>
                      </div>
                    </div>
                    <button className="ml-auto p-1 rounded-lg hover:bg-muted">
                      <MoreHorizontal className="size-4 text-slate-500" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Recommended */}
            <section className="space-y-3">
              <div className="text-sm font-semibold text-slate-700">Recommended</div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {RECOMMENDED.map((a) => (
                  <a key={a.id} href={`/insights/${a.id}`} className="block">
                    <Card className="overflow-hidden hover:bg-muted transition-colors">
                      <CardContent className="p-0">
                        <div className="aspect-[16/9] overflow-hidden">
                          <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3">
                          <div className="text-xs text-slate-500">{a.category} • {a.date}</div>
                          <div className="font-medium line-clamp-2">{a.title}</div>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            </section>

            {/* Search results demo (stateful) */}
            {q || active !== "All" ? (
              <section className="space-y-3">
                <div className="text-sm font-semibold text-slate-700">
                  Results ({filtered.length})
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filtered.slice(0, 6).map((a) => (
                    <a key={a.id} href={`/insights/${a.id}`} className="block">
                      <Card className="overflow-hidden hover:bg-muted transition-colors">
                        <CardContent className="p-0">
                          <div className="aspect-[16/9] overflow-hidden">
                            <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="p-3 space-y-1">
                            <div className="text-xs text-slate-500">{a.category} • {a.date}</div>
                            <div className="font-medium line-clamp-2">{a.title}</div>
                            <div className="flex items-center gap-2">
                              <AvatarMini name={a.author} />
                              <div className="text-xs text-slate-600">{a.author}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            {/* Move sidebar cards into main flow on small screens using order utilities */}
            <Card className="order-first xl:order-none">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-slate-700">Trending Tags</div>
                  <button className="p-1 rounded-lg hover:bg-muted">
                    <MoreHorizontal className="size-4 text-slate-500" />
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  {trending.slice(0, 5).map((t) => (
                    <button
                      key={t.tag}
                      onClick={() => setActive(t.category as Tag)}
                      className="w-full text-left p-2 rounded-xl hover:bg-muted"
                    >
                      <div className="font-medium">{t.tag}</div>
                      <div className="text-xs text-slate-500">
                        {t.category} • {t.count} articles
                      </div>
                    </button>
                  ))}
                </div>
                <Button variant="outline" className="mt-3 w-full rounded-xl">
                  Show More
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-slate-700">Top Author</div>
                  <button className="p-1 rounded-lg hover:bg-muted">
                    <MoreHorizontal className="size-4 text-slate-500" />
                  </button>
                </div>
                <ScrollArea className="mt-4 h-64 pr-3">
                  <div className="space-y-3">
                    {topAuthors.map((a, i) => (
                      <div key={i}>
                        <div className="flex items-center gap-3">
                          <img src={a.avatar} alt={a.name} className="w-8 h-8 rounded-full" />
                          <div className="min-w-0">
                            <div className="font-medium text-sm">{a.name}</div>
                            <div className="text-xs text-slate-500">{a.followers} Followers</div>
                          </div>
                          <Button size="sm" className="ml-auto rounded-xl">Follow</Button>
                        </div>
                        {i < topAuthors.length - 1 ? <Separator className="my-3" /> : null}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}

function AvatarMini({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-semibold grid place-items-center">
      {initials}
    </div>
  );
}