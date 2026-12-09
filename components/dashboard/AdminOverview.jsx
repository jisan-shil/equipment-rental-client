"use client";

import {
  FaUsers, FaBoxes, FaClipboardList, FaHourglassHalf, FaCheckCircle, FaDollarSign,
} from "react-icons/fa";
import { useApi } from "@/lib/useApi";
import { money } from "@/lib/format";
import Loader from "../Loader";
import { StatCard, ChartCard, BarBox, LineBox, DonutBox } from "./Charts";

export default function AdminOverview() {
  const { data: s, loading, error } = useApi("/analytics/admin");
  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={FaUsers} label="Total Users" value={s.totalUsers} />
        <StatCard icon={FaBoxes} label="Total Equipment" value={s.totalEquipment} />
        <StatCard icon={FaClipboardList} label="Total Bookings" value={s.totalBookings} />
        <StatCard icon={FaHourglassHalf} label="Pending Approvals" value={s.pendingApprovals} />
        <StatCard icon={FaCheckCircle} label="Completed Rentals" value={s.completedRentals} />
        <StatCard icon={FaDollarSign} label="Total Revenue" value={money(s.totalRevenue)} />
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Monthly Bookings">
          <BarBox data={s.monthlyBookings} xKey="month" dataKey="bookings" name="Bookings" />
        </ChartCard>
        <ChartCard title="Monthly Revenue ($)">
          <LineBox data={s.monthlyBookings} xKey="month" dataKey="revenue" name="Revenue" />
        </ChartCard>
        <ChartCard title="Equipment by Category">
          <DonutBox data={s.byCategory} />
        </ChartCard>
        <ChartCard title="Bookings by Status">
          <DonutBox data={s.byStatus} />
        </ChartCard>
      </div>
    </div>
  );
}