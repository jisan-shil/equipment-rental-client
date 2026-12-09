"use client";

import { FaClipboardList, FaCalendarCheck, FaDollarSign, FaHeart } from "react-icons/fa";
import { useApi } from "@/lib/useApi";
import { money } from "@/lib/format";
import Loader from "../Loader";
import { StatCard, ChartCard, BarBox } from "./Charts";

export default function CustomerOverview() {
  const { data: s, loading, error } = useApi("/analytics/customer");
  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FaClipboardList} label="Total Rentals" value={s.totalRentals} />
        <StatCard icon={FaCalendarCheck} label="Active Rentals" value={s.activeRentals} />
        <StatCard icon={FaDollarSign} label="Total Spent" value={money(s.totalSpent)} />
        <StatCard icon={FaHeart} label="Favorites" value={s.favoriteCount} />
      </div>
      <ChartCard title="Monthly Spending ($)">
        <BarBox data={s.monthlySpending} xKey="month" dataKey="spent" name="Spent" />
      </ChartCard>
    </div>
  );
}