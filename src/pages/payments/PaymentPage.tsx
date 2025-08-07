import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { ScrollArea } from "@/components/ui/scroll-area.tsx";
import { CreditCard, Landmark, Plus, Building2, Wifi, GraduationCap, ChevronDown } from "lucide-react";

type Provider = { id: string; name: string };

const categories: { name: string; icon: any; providers: Provider[] }[] = [
  {
    name: "Internet & Cable TV",
    icon: Wifi,
    providers: [
      { id: "p1", name: "Comcast Xfinity" },
      { id: "p2", name: "AT&T Internet and Cable" },
      { id: "p3", name: "Spectrum Cable Services" },
      { id: "p4", name: "Verizon Fios" },
      { id: "p5", name: "Cox Communications" },
      { id: "p6", name: "DirecTV" },
      { id: "p7", name: "DISH Network" },
      { id: "p8", name: "Frontier Communications" },
    ],
  },
  {
    name: "Education",
    icon: GraduationCap,
    providers: [
      { id: "e1", name: "Coursera" },
      { id: "e2", name: "Udemy" },
    ],
  },
  {
    name: "Insurance",
    icon: Building2,
    providers: [
      { id: "i1", name: "Geico Insurance" },
      { id: "i2", name: "State Farm" },
    ],
  },
];

function Categories() {
  return (
    <Card className="rounded-2xl h-full">
      <CardContent className="p-4 h-full flex flex-col">
        <div className="grid grid-cols-4 gap-2">
          <Button variant="outline" className="rounded-xl justify-start gap-2"><CreditCard className="size-4" /> Transfer</Button>
          <Button variant="outline" className="rounded-xl justify-start gap-2"><Landmark className="size-4" /> Payment</Button>
          <Button variant="outline" className="rounded-xl justify-start gap-2"><Building2 className="size-4" /> Virtual Acc</Button>
          <Button variant="outline" className="rounded-xl justify-start gap-2"><Plus className="size-4" /> Top Up</Button>
        </div>

        <Input placeholder="Search providers" className="mt-4 rounded-xl" />

        <ScrollArea className="mt-4">
          <div className="space-y-3 pr-2">
            {categories.map((cat) => (
              <div key={cat.name} className="rounded-2xl border">
                <button className="w-full flex items-center justify-between p-3">
                  <span className="inline-flex items-center gap-2">
                    <cat.icon className="size-4 text-emerald-600" /> {cat.name}
                  </span>
                  <ChevronDown className="size-4 text-slate-500" />
                </button>
                <div className="px-3 pb-3">
                  <ul className="space-y-1">
                    {cat.providers.map((p) => (
                      <li key={p.id}>
                        <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted">{p.name}</button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

function RecentPayments() {
  const items = [
    { name: "Geico Insurance", amount: 450, status: "Successful" },
    { name: "DISH Network", amount: 890, status: "Successful" },
    { name: "Coursera", amount: 120, status: "Successful" },
  ];
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4">
        <div className="text-sm text-slate-600">Recent Payments</div>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
          {items.map((i) => (
            <div key={i.name} className="rounded-xl border p-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{i.name}</div>
                <div className="text-xs text-slate-500">${i.amount}</div>
              </div>
              <Badge className="rounded-full bg-emerald-50 text-emerald-700">{i.status}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function PaymentForm() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4 space-y-4">
        <div className="rounded-2xl bg-emerald-50 p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-white p-4 border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Freedom Unlimited Mastercard</div>
                  <div className="text-2xl font-extrabold">$539,000</div>
                  <div className="text-xs text-slate-500">5582 5574 8376 5487</div>
                </div>
                <div className="uppercase text-slate-500">VISA</div>
              </div>
            </div>
            <div className="rounded-xl bg-white p-4 border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Platinum Plus Visa</div>
                  <div className="text-2xl font-extrabold">$415,000</div>
                  <div className="text-xs text-slate-500">4532 8723 0045 9967</div>
                </div>
                <div className="uppercase text-slate-500">VISA</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-slate-600 mb-1">Service Category</div>
              <Button variant="outline" className="w-full justify-between rounded-xl">
                <span className="inline-flex items-center gap-2"><Wifi className="size-4" /> Internet & Cable TV</span>
                <ChevronDown className="size-4" />
              </Button>
            </div>
            <div>
              <div className="text-sm text-slate-600 mb-1">Service Provider</div>
              <Button variant="outline" className="w-full justify-between rounded-xl">
                Comcast Xfinity <ChevronDown className="size-4" />
              </Button>
            </div>
          </div>

          <div>
            <div className="text-sm text-slate-600 mb-1">Virtual Account</div>
            <Input placeholder="9876543210" className="rounded-xl" />
          </div>
          <div>
            <div className="text-sm text-slate-600 mb-1">Amount</div>
            <Input placeholder="$150.00" className="rounded-xl" />
          </div>

          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" className="rounded-xl">Cancel</Button>
            <Button className="rounded-xl">Proceed to Payment</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PaymentPage() {
  return (
    <>
      <Header />
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold">Payment</h2>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-1 h-[70vh]">
            <Categories />
          </div>
          <div className="xl:col-span-2 space-y-6">
            <RecentPayments />
            <PaymentForm />
          </div>
        </div>
      </div>
    </>
  );
}