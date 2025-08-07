import { useMemo } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar.tsx";
import { Header } from "@/components/layout/Header.tsx";
import { OverviewCards } from "@/components/sections/OverviewCards.tsx";
import { CashflowCard } from "@/components/sections/CashflowCard.tsx";
import { ExpenseBreakdown } from "@/components/sections/ExpenseBreakdown.tsx";
import { FinanceScore } from "@/components/sections/FinanceScore.tsx";
import { BalanceCards } from "@/components/sections/BalanceCards.tsx";
import { RecentTransactions } from "@/components/sections/RecentTransactions.tsx";
import { SavingPlans } from "@/components/sections/SavingPlans.tsx";
import { RecentActivities } from "@/components/sections/RecentActivities.tsx";
import CardsPage from "@/pages/CardsPage.tsx";
import InboxPage from "@/pages/InboxPage.tsx";
import SavingPlansPage from "@/pages/SavingPlansPage.tsx";
import TransferPage from "@/pages/payments/TransferPage.tsx";
import TransactionsPage from "@/pages/TransactionsPage.tsx";
import InvoicesPage from "@/pages/InvoicesPage.tsx";
import InvestmentsPage from "@/pages/InvestmentsPage.tsx";
import PromosPage from "@/pages/PromosPage.tsx";
import PromoDetailsPage from "@/pages/PromoDetailsPage.tsx";
import InsightsPage from "@/pages/InsightsPage.tsx";
import "./index.css";

function Dashboard() {
  const stats = useMemo(
    () => ({
      income: 8500,
      expense: 4900,
      savings: 2000,
      investment: 1600,
    }),
    []
  );

  return (
    <>
      <Header />
      <div className="space-y-6">
        <OverviewCards stats={stats} />
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <CashflowCard />
            <RecentTransactions />
          </div>
          <div className="space-y-6">
            <ExpenseBreakdown />
            <FinanceScore />
            <BalanceCards />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SavingPlans />
          <RecentActivities />
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen grid grid-cols-1 md:grid-cols-[240px_1fr] xl:grid-cols-[260px_1fr_360px] gap-6 bg-muted">
        <Sidebar />
        <main className="py-6 pr-6 col-span-1 md:col-span-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/cards" element={<CardsPage />} />
            <Route path="/inbox" element={<InboxPage />} />
            <Route path="/saving-plans" element={<SavingPlansPage />} />
            {/* Payments section routes */}
            <Route path="/payments/transfer" element={<TransferPage />} />
            {/* Transactions */}
            <Route path="/transactions" element={<TransactionsPage />} />
            {/* Invoices */}
            <Route path="/invoices" element={<InvoicesPage />} />
            {/* Investments */}
            <Route path="/investments" element={<InvestmentsPage />} />
            {/* Promos */}
            <Route path="/promos" element={<PromosPage />} />
            <Route path="/promos/:id" element={<PromoDetailsPage />} />
            {/* Insights */}
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
