import { Header } from "@/components/layout/Header.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import { ScrollArea } from "@/components/ui/scroll-area.tsx";
import { Mail, Search, ChevronLeft, ChevronRight, Archive, Trash2, Star, MoreHorizontal } from "lucide-react";

type Message = {
  id: string;
  title: string;
  preview: string;
  date: string;
  unread?: boolean;
  starred?: boolean;
};

const MESSAGES: Message[] = [
  { id: "1", title: "Account Security Update", preview: "Your password was successfully updated.", date: "03:45 PM", unread: true },
  { id: "2", title: "Successful Transfer Completed", preview: "Your transfer of $1,000 to Sarah Connors is complete.", date: "08:00 AM" },
  { id: "3", title: "Payment Received", preview: "You've received a payment of $750 from Mike Johnson.", date: "Sep 21" },
  { id: "4", title: "Investment Alert: Tech Stocks Surge", preview: "Check out the latest surge in tech stocks today!", date: "Sep 19" },
  { id: "5", title: "Monthly Account Summary", preview: "Your monthly account summary is ready to view.", date: "Sep 17" },
  { id: "6", title: "Budget Close to Limit", preview: "You are nearing your set budget limit for groceries this month.", date: "Sep 17" },
  { id: "7", title: "Scheduled Maintenance Reminder", preview: "We will undergo scheduled maintenance from 12 AM to 3 AM tonight.", date: "Sep 14" },
  { id: "8", title: "New Feature: Advanced Budgeting", preview: "Explore our new advanced budgeting tools to better manage your finances.", date: "Sep 14", starred: true },
  { id: "9", title: "Annual Account Review Ready", preview: "Your yearly financial review is now available.", date: "Sep 13" },
  { id: "10", title: "Credit Score Update", preview: "Your latest credit score has been updated.", date: "Sep 12" },
];

function InboxList({ onSelect, selectedId }: { onSelect: (id: string) => void; selectedId: string }) {
  return (
    <Card className="rounded-2xl h-full">
      <CardContent className="p-4 h-full flex flex-col">
        <div className="relative">
          <Search className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input placeholder="Search inbox" className="pl-9 rounded-xl" />
        </div>

        <ScrollArea className="mt-4">
          <ul className="space-y-2 pr-2">
            {MESSAGES.map((m) => {
              const active = selectedId === m.id;
              return (
                <li key={m.id}>
                  <button
                    onClick={() => onSelect(m.id)}
                    className={`w-full text-left p-3 rounded-xl border transition grid grid-cols-[auto_1fr_auto] items-start gap-3
                    ${active ? "bg-emerald-50 border-emerald-100" : "bg-white hover:bg-muted"}`}
                  >
                    <span className={`size-8 rounded-full grid place-items-center ${m.unread ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                      <Mail className="size-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="font-semibold">{m.title}</div>
                        {m.unread && <span className="size-2 rounded-full bg-emerald-500" />}
                        {m.starred && <Star className="size-3 text-amber-500 fill-amber-500" />}
                      </div>
                      <div className="text-xs text-slate-500 line-clamp-1">{m.preview}</div>
                    </div>
                    <div className="text-xs text-slate-500">{m.date}</div>
                  </button>
                </li>
              );
            })}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

function MessageBody() {
  return (
    <Card className="rounded-2xl h-full">
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">4 from 36</div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="rounded-full"><ChevronLeft className="size-4" /></Button>
            <Button variant="ghost" size="icon" className="rounded-full"><ChevronRight className="size-4" /></Button>
          </div>
        </div>

        <h2 className="text-xl font-extrabold">New Feature: Advanced Budgeting Tools</h2>
        <div className="text-xs text-slate-500">14 September 2028, 07:00 AM</div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="rounded-full"><Archive className="size-4" /></Button>
          <Button variant="outline" size="icon" className="rounded-full"><Trash2 className="size-4" /></Button>
          <Button variant="outline" size="icon" className="rounded-full"><Star className="size-4" /></Button>
          <Button variant="outline" size="icon" className="rounded-full"><MoreHorizontal className="size-4" /></Button>
        </div>

        <Separator />

        <div className="prose prose-slate max-w-none">
          <p>Hello Andrew,</p>
          <p>
            We're excited to announce the launch of our new Advanced Budgeting Tools! Designed to give you greater control over your finances,
            these tools come packed with features that allow for more detailed budgeting, customized spending alerts, and interactive assessments.
          </p>

          <p>Starting today, you can access these features through your Coinest dashboard. Here's what you can look forward to:</p>
          <ul>
            <li>Custom Budget Categories: tailor your budget to match your spending habits.</li>
            <li>Spending Alerts: get notifications when you're close to limits.</li>
            <li>Financial Health Score snapshots based on income, expenses, and savings.</li>
          </ul>

          <p>As always, we're here to support you on your financial journey. If you have questions or need assistance, reach out to support.</p>
          <p>Best,<br/>The Coinest Team</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="rounded-2xl">
            <CardContent className="p-4">
              <div className="text-sm text-slate-600">Budget Categories</div>
              <div className="mt-4 grid grid-cols-2 gap-4 items-center">
                <div className="relative aspect-square">
                  <svg viewBox="0 0 36 36" className="w-full h-full">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#84cc16" strokeWidth="3" strokeDasharray="60 40" strokeLinecap="round" />
                    <circle cx="18" cy="18" r="12" fill="none" stroke="#bbf7d0" strokeWidth="3" strokeDasharray="40 60" strokeLinecap="round" />
                    <circle cx="18" cy="18" r="8" fill="none" stroke="#d9f99d" strokeWidth="3" strokeDasharray="30 70" strokeLinecap="round" />
                  </svg>
                </div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-center justify-between"><span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-500" /> Rent & Living</span><span>60%</span></li>
                  <li className="flex items-center justify-between"><span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-lime-400" /> Investment</span><span>15%</span></li>
                  <li className="flex items-center justify-between"><span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-200" /> Education</span><span>12%</span></li>
                  <li className="flex items-center justify-between"><span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-lime-200" /> Food & Drink</span><span>8%</span></li>
                  <li className="flex items-center justify-between"><span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-300" /> Entertainment</span><span>5%</span></li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-4">
              <div className="text-sm text-slate-600">Spending Limits</div>
              <div className="mt-3 rounded-full h-3 bg-emerald-100 overflow-hidden">
                <div className="h-full bg-lime-500 w-[45%]" />
              </div>
              <div className="mt-2 text-sm text-slate-600">$4,500.00 spent of $10,000.00 <span className="ml-2 font-semibold text-slate-800">45%</span></div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Finance Score</div>
                  <div className="text-2xl font-extrabold">Excellent</div>
                </div>
                <Badge className="rounded-full bg-emerald-50 text-emerald-700">92%</Badge>
              </div>
              <div className="mt-3 rounded-full h-3 bg-emerald-100 overflow-hidden">
                <div className="h-full bg-emerald-500 w-[92%]" />
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}

export default function InboxPage() {
  return (
    <>
      <Header />
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold">Inbox</h2>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-1 h-[70vh]">
            <InboxList onSelect={() => {}} selectedId="8" />
          </div>
          <div className="xl:col-span-2 h-[70vh]">
            <MessageBody />
          </div>
        </div>
      </div>
    </>
  );
}