"use client";

import { FaBoxes, FaCheckCircle, FaDollarSign, FaClipboardList } from "react-icons/fa";
import { useApi } from "@/lib/useApi";
import { money } from "@/lib/format";
import Loader from "../Loader";
import { StatCard, ChartCard, BarBox, LineBox } from "./Charts";

export default function OwnerOverview() {
  const { data: s, loading, error } = useApi("/analytics/owner");
  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FaBoxes} label="Total Listed Equipment" value={s.totalEquipment} />
        <StatCard icon={FaClipboardList} label="Total Bookings" value={s.totalBookings} />
        <StatCard icon={FaCheckCircle} label="Completed Rentals" value={s.completedRentals} />
        <StatCard icon={FaDollarSign} label="Total Earnings" value={money(s.totalEarnings)} />
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Monthly Earnings ($)">
          <BarBox data={s.monthlyEarnings} xKey="month" dataKey="earnings" name="Earnings" />
        </ChartCard>
        <ChartCard title="Monthly Paid Rentals">
          <LineBox data={s.monthlyEarnings} xKey="month" dataKey="rentals" name="Rentals" />
        </ChartCard>
      </div>
    </div>
  );
}