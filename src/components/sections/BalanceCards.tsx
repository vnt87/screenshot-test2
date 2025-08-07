import { Card, CardContent } from "../ui/card.tsx";
import { CreditCard } from "lucide-react";

export function BalanceCards() {
  return (
    <div className="space-y-4">
      <Card className="rounded-2xl">
        <CardContent className="p-5">
          <div className="text-sm text-slate-500">Balance</div>
          <div className="mt-1 text-3xl font-extrabold">$1,377,000</div>

          <div className="mt-4 grid gap-3">
            <div className="rounded-xl bg-emerald-50 p-4 flex items-center gap-3">
              <div className="size-9 rounded-lg bg-white grid place-items-center text-emerald-600">
                <CreditCard className="size-5" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-slate-500">Platinum Plus Visa</div>
                <div className="font-semibold">$415,000</div>
                <div className="text-[10px] text-slate-400">4532 8723 0045 9967</div>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 flex items-center gap-3">
              <div className="size-9 rounded-lg bg-white grid place-items-center text-slate-700">
                <CreditCard className="size-5" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-slate-500">Freedom Unlimited Mastercard</div>
                <div className="font-semibold">$532,000</div>
                <div className="text-[10px] text-slate-400">5582 8597 3487 5487</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}