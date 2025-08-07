import { Home, CreditCard, Receipt, Wallet, PiggyBank, BarChart3, Inbox, Gift, PieChart, ChevronRight, Lock } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar.tsx";
import { Button } from "../ui/button.tsx";
import { Separator } from "../ui/separator.tsx";
import { ScrollArea } from "../ui/scroll-area.tsx";
import { Link, useLocation } from "react-router-dom";
import React from "react";

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

type NavLeaf = { icon: IconType; label: string; to: string; badge?: number };
type NavGroup = { icon: IconType; label: string; to: string; children: { label: string; to: string }[] };
type NavItem = NavLeaf | NavGroup;

const nav: NavItem[] = [
  { icon: Home, label: "Dashboard", to: "/" },
  {
    icon: Wallet,
    label: "Payments",
    to: "/payments",
    children: [
      { label: "Transfer", to: "/payments/transfer" },
      { label: "Payment", to: "/payments/payment" },
    ],
  },
  { icon: Receipt, label: "Transactions", to: "/transactions" },
  { icon: Receipt, label: "Invoices", to: "/invoices" },
  { icon: CreditCard, label: "Cards", to: "/cards" },
  { icon: PiggyBank, label: "Saving Plans", to: "/saving-plans" },
  { icon: PieChart, label: "Investments", to: "/investments" },
  { icon: Inbox, label: "Inbox", to: "/inbox", badge: 9 },
  { icon: Gift, label: "Promos", to: "/promos" },
  { icon: BarChart3, label: "Insights", to: "/insights" },
];

export function Sidebar() {
  const location = useLocation();
  const [openGroup, setOpenGroup] = React.useState<string | null>(() => {
    const match = ["/payments"].find((p) => location.pathname.startsWith(p));
    return match ?? null;
  });

  React.useEffect(() => {
    if (location.pathname.startsWith("/payments")) {
      setOpenGroup("/payments");
    }
  }, [location.pathname]);

  return (
    <aside className="hidden md:flex flex-col h-screen sticky top-0 px-4 py-6 bg-white/70 backdrop-blur border-r border-border rounded-r-2xl">
      <div className="flex items-center gap-2 px-2">
        <div className="size-8 rounded-lg bg-emerald-100 grid place-items-center text-emerald-600 font-bold">
          $
        </div>
        <span className="font-extrabold tracking-tight">COINEST</span>
      </div>

      <ScrollArea className="mt-6">
        <nav className="space-y-1 pr-2">
          {nav.map((item) => {
            const isGroup = "children" in item;
            const active =
              location.pathname === item.to ||
              (item.to !== "/" && location.pathname.startsWith(item.to));

            if (!isGroup) {
              const leaf = item as NavLeaf;
              const SingleIcon = leaf.icon;
              return (
                <Link
                  key={leaf.label}
                  to={leaf.to}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition
                  ${active ? "bg-emerald-50 text-emerald-700" : "hover:bg-muted text-slate-600"}`}
                >
                  <SingleIcon className="size-4" />
                  <span className="flex-1 text-left">{leaf.label}</span>
                  {leaf.badge ? (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-rose-100 text-rose-600">
                      {leaf.badge}
                    </span>
                  ) : null}
                </Link>
              );
            }

            const group = item as NavGroup;
            const expanded = openGroup === group.to;
            const GroupIcon = group.icon;
            return (
              <div key={group.label} className="space-y-1">
                <button
                  type="button"
                  onClick={() => setOpenGroup(expanded ? null : group.to)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition
                  ${expanded ? "bg-emerald-50 text-emerald-700" : "hover:bg-muted text-slate-600"}`}
                >
                  <GroupIcon className="size-4" />
                  <span className="flex-1 text-left">{group.label}</span>
                </button>
                {expanded && (
                  <div className="ml-6 space-y-1">
                    {group.children.map((c) => {
                      const subActive = location.pathname === c.to;
                      return (
                        <Link
                          key={c.to}
                          to={c.to}
                          className={`w-full block px-3 py-2 rounded-lg text-sm transition
                          ${subActive ? "bg-emerald-50 text-emerald-700" : "hover:bg-muted text-slate-600"}`}
                        >
                          {c.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="mt-auto">
        <div className="relative rounded-2xl p-4 bg-emerald-50 overflow-hidden">
          <div className="absolute -right-4 -top-4 size-20 rounded-full bg-emerald-100" />
          <div className="absolute -right-10 top-8 size-28 rounded-full bg-emerald-100" />
          <div className="flex items-center justify-between">
            <div className="size-10 rounded-xl bg-white grid place-items-center text-emerald-600">
              <Lock className="size-5" />
            </div>
            <Button size="sm" className="rounded-full bg-emerald-600 hover:bg-emerald-700">
              Get Pro <ChevronRight className="ml-1 size-4" />
            </Button>
          </div>
          <p className="mt-3 text-xs text-slate-600">
            Gain full access to your finances with detailed analytics and graphs
          </p>
        </div>

        <Separator className="my-4" />
        <div className="flex items-center gap-3 px-2">
          <Avatar className="size-8">
            <AvatarImage src="https://i.pravatar.cc/40?img=3" />
            <AvatarFallback>AF</AvatarFallback>
          </Avatar>
          <div className="text-sm leading-tight">
            <div className="font-semibold">Andrew Forbist</div>
            <div className="text-slate-500">andrew@company.com</div>
          </div>
        </div>
      </div>
    </aside>
  );
}