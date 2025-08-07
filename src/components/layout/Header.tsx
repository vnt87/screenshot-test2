import { Search, Bell, Settings, ShieldCheck } from "lucide-react";
import { Input } from "../ui/input.tsx";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar.tsx";
import { Button } from "../ui/button.tsx";

export function Header() {
  return (
    <header className="flex items-center gap-4 mb-6">
      <h1 className="text-2xl font-extrabold text-slate-800 flex-1">Dashboard</h1>

      <div className="hidden md:flex items-center gap-2 w-[420px]">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <Input placeholder="Search placeholder" className="pl-9 rounded-xl" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" className="rounded-full">
          <ShieldCheck className="size-4" />
        </Button>
        <Button variant="outline" size="icon" className="rounded-full">
          <Settings className="size-4" />
        </Button>
        <Button variant="outline" size="icon" className="rounded-full relative">
          <Bell className="size-4" />
          <span className="absolute -top-1 -right-1 size-2 bg-rose-500 rounded-full" />
        </Button>
        <Avatar className="size-9">
          <AvatarImage src="https://i.pravatar.cc/64?img=5" />
          <AvatarFallback>AF</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}