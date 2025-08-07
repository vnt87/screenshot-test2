import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ChevronLeft, Copy } from "lucide-react";

/**
 * Reuse the same mock list as PromosPage. In a real app this would come from a store/API.
 */
type Promo = {
  id: string;
  title: string;
  description: string;
  dateLabel: string;
  dateValue: string;
  category: string;
  image: string;
};

const PROMOS: Promo[] = [
  { id: "p6", title: "Travel Rewards Special", description: "Earn triple points on all travel-related purchases when booking through our exclusive partner portals. Perfect for frequent travelers looking to maximize rewards on their trips. Enjoy the freedom to explore new destinations while accumulating rewards faster, ensuring your travel budget works harder for you.", dateLabel: "Promo Period", dateValue: "Nov 1 - Nov 30, 2028", category: "Travel", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop" },
  { id: "p3", title: "Investment Account Bonus", description: "Open an investment account with us and get a $100 bonus when you deposit $5,000 within the first 30 days.", dateLabel: "Start Date", dateValue: "Oct 10, 2028", category: "Investment", image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1200&auto=format&fit=crop" },
  { id: "p8", title: "Cash Back Shopping Event", description: "Earn 5% cash back on all purchases at select retailers this weekend only.", dateLabel: "Event Date", dateValue: "Oct 5–7, 2028", category: "Shopping", image: "https://images.unsplash.com/photo-1542623024-a797a755b8bd?q=80&w=1200&auto=format&fit=crop" },
];

function usePromo(id?: string) {
  return useMemo(() => PROMOS.find((p) => p.id === id) ?? PROMOS[0], [id]);
}

export default function PromoDetailsPage() {
  const params = useParams();
  const promo = usePromo(params.id);

  const terms = [
    "Must book travel through designated Coinest partner portals.",
    "Triple points apply only to the first $5,000 of travel expenses.",
    "Points are awarded after travel is completed.",
    "Cancellations may result in forfeiture of bonus points.",
  ];

  const partners = ["Expedia", "Booking.com", "Airbnb"];

  return (
    <>
      <Header />
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Link to="/promos">
            <Button variant="outline" className="rounded-xl gap-2">
              <ChevronLeft className="size-4" /> Back
            </Button>
          </Link>
          <h2 className="text-xl font-extrabold">Promo Details</h2>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
          {/* Main */}
          <div className="space-y-6">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img src={promo.image} alt={promo.title} className="w-full max-h-[320px] object-cover" />
              </CardContent>
            </Card>

            <div className="space-y-4 bg-white rounded-2xl p-6 border">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-2xl font-extrabold">{promo.title}</div>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                    <Info label="Promo Period" value={promo.dateValue} />
                    <Info label="Usage Period" value="During the promo period and completed by March 31, 2029" />
                    <Info label="Minimum Transaction" value="$300" />
                  </div>
                </div>
                <Badge variant="outline" className="rounded-full">{promo.category}</Badge>
              </div>

              <Section title="About">
                <p className="text-slate-700 leading-relaxed">{promo.description}</p>
              </Section>

              <Section title="How To">
                <ol className="list-decimal pl-5 space-y-1 text-slate-700">
                  <li>Log into your Coinest account.</li>
                  <li>Navigate to the Rewards section and use partner links to book travel.</li>
                  <li>Points automatically triple for eligible transactions.</li>
                </ol>
              </Section>

              <Section title="Terms & Conditions">
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  {terms.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              </Section>

              <Section title="Partners">
                <ul className="list-disc pl-5 text-slate-700">
                  {partners.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </Section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Voucher code="TRAVEL3X" label="Valid for Hotels, Flights, and Experiences" />
                <Voucher code="GOTRAVEL" label="Valid for Airport Transfer and Car Rental" />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-5">
                <div className="text-sm text-slate-600">Share</div>
                <div className="mt-3 flex gap-2">
                  {["🔗", "✉️", "📘", "❌"].map((s, i) => (
                    <button key={i} className="px-3 py-1.5 rounded-lg bg-muted text-slate-700">{s}</button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="p-5">
                <div className="text-sm text-slate-600 mb-3">Related Promos</div>
                <div className="space-y-4">
                  {PROMOS.filter((p) => p.id !== promo.id).map((r) => (
                    <Link key={r.id} to={`/promos/${r.id}`} className="block rounded-xl overflow-hidden border hover:bg-muted">
                      <img src={r.image} alt={r.title} className="w-full h-28 object-cover" />
                      <div className="p-3">
                        <div className="text-[11px] text-slate-500">{r.category}</div>
                        <div className="font-medium text-sm line-clamp-2">{r.title}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-muted p-3">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="font-medium text-slate-700">{value}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pt-4">
      <div className="text-sm font-semibold text-slate-700">{title}</div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Voucher({ code, label }: { code: string; label: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="text-sm font-semibold">Voucher Code</div>
        <div className="mt-2 rounded-xl bg-emerald-50 text-emerald-800 px-3 py-2 font-mono">{code}</div>
        <div className="text-xs text-slate-500 mt-1">{label}</div>
        <Button variant="outline" className="mt-3 w-full rounded-xl gap-2">
          <Copy className="size-4" /> Copy Code
        </Button>
      </CardContent>
    </Card>
  );
}