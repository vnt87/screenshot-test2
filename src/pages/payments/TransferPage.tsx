import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import { ScrollArea } from "@/components/ui/scroll-area.tsx";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar.tsx";
import { CreditCard, Send, Landmark, Users, Plus, ChevronDown } from "lucide-react";

const contacts = [
  { id: "c1", name: "Abe Reeves", acct: "120987654322", img: "https://i.pravatar.cc/40?img=12" },
  { id: "c2", name: "Audrey Murphy", acct: "120987654328", img: "https://i.pravatar.cc/40?img=25" },
  { id: "c3", name: "Bob Johnson", acct: "120987654324", img: "https://i.pravatar.cc/40?img=14" },
  { id: "c4", name: "Cho Wan Kim", acct: "120987654327", img: "https://i.pravatar.cc/40?img=30" },
  { id: "c5", name: "Cynthia Watson", acct: "120987654323", img: "https://i.pravatar.cc/40?img=32" },
  { id: "c6", name: "Edna Connors", acct: "120987654321", img: "https://i.pravatar.cc/40?img=36" },
  { id: "c7", name: "Jade Brown", acct: "120987654325", img: "https://i.pravatar.cc/40?img=47" },
  { id: "c8", name: "Miles Sanders", acct: "120987654326", img: "https://i.pravatar.cc/40?img=52" },
];

function ContactsList() {
  return (
    <Card className="rounded-2xl h-full">
      <CardContent className="p-4 h-full flex flex-col">
        <div className="grid grid-cols-4 gap-2">
          <Button variant="outline" className="rounded-xl justify-start gap-2"><Send className="size-4" /> Transfer</Button>
          <Button variant="outline" className="rounded-xl justify-start gap-2"><CreditCard className="size-4" /> Payment</Button>
          <Button variant="outline" className="rounded-xl justify-start gap-2"><Landmark className="size-4" /> Virtual Acc</Button>
          <Button variant="outline" className="rounded-xl justify-start gap-2"><Plus className="size-4" /> Top Up</Button>
        </div>

        <div className="mt-4">
          <Input placeholder="Search account" className="rounded-xl" />
        </div>

        <ScrollArea className="mt-4">
          <ul className="space-y-2 pr-2">
            {contacts.map((c) => (
              <li key={c.id}>
                <button className="w-full p-3 rounded-xl border bg-white hover:bg-muted text-left flex items-center gap-3">
                  <Avatar className="size-8">
                    <AvatarImage src={c.img} />
                    <AvatarFallback>{c.name.at(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-slate-500">{c.acct}</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </ScrollArea>

        <Button className="mt-4 rounded-xl">Add New Recipient</Button>
      </CardContent>
    </Card>
  );
}

function RecentTransfers() {
  const items = [
    { name: "Bob Johnson", amount: 560, status: "Successful", img: "https://i.pravatar.cc/40?img=14" },
    { name: "Abe Reeves", amount: 1000, status: "Pending", img: "https://i.pravatar.cc/40?img=12" },
    { name: "Miles Sanders", amount: 320, status: "Successful", img: "https://i.pravatar.cc/40?img=52" },
  ];
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4">
        <div className="text-sm text-slate-600">Recent Transfer</div>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
          {items.map((i) => (
            <div key={i.name} className="rounded-xl border p-3 flex items-center gap-3">
              <Avatar className="size-8">
                <AvatarImage src={i.img} />
                <AvatarFallback>{i.name.at(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="font-medium">{i.name}</div>
                <div className="text-xs text-slate-500">${i.amount}</div>
              </div>
              <Badge className={`rounded-full ${i.status === "Successful" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                {i.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function TransferForm() {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <Button className="rounded-full bg-slate-800 hover:bg-slate-900">Local</Button>
          <Button variant="outline" className="rounded-full">International</Button>
        </div>

        <div className="rounded-2xl bg-emerald-50 p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-white p-4 border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Elite Traveler Mastercard</div>
                  <div className="text-2xl font-extrabold">$643,000</div>
                  <div className="text-xs text-slate-500">5589 9955 7766 3321</div>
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
              <div className="text-sm text-slate-600 mb-1">Select Recipient</div>
              <Button variant="outline" className="w-full justify-between rounded-xl">
                <span className="inline-flex items-center gap-2"><CreditCard className="size-4" /> Jade Brown - 120987654325</span>
                <ChevronDown className="size-4" />
              </Button>
            </div>
            <div>
              <div className="text-sm text-slate-600 mb-1">Transfer Method</div>
              <Button variant="outline" className="w-full justify-between rounded-xl">
                Instant Transfer <ChevronDown className="size-4" />
              </Button>
            </div>
          </div>

          <div>
            <div className="text-sm text-slate-600 mb-1">Amount</div>
            <Input placeholder="$250.00" className="rounded-xl" />
          </div>
          <div>
            <div className="text-sm text-slate-600 mb-1">Note</div>
            <Input placeholder="Payment for shared vacation expenses" className="rounded-xl" />
          </div>

          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" className="rounded-xl">Cancel</Button>
            <Button className="rounded-xl">Send Money</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function TransferPage() {
  return (
    <>
      <Header />
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold">Transfer</h2>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-1 h-[70vh]"><ContactsList /></div>
          <div className="xl:col-span-2 space-y-6">
            <RecentTransfers />
            <TransferForm />
          </div>
        </div>
      </div>
    </>
  );
}