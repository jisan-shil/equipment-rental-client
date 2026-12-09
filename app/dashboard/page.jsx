"use client";

import { useSession } from "@/lib/auth-client";
import AdminOverview from "@/components/dashboard/AdminOverview";
import OwnerOverview from "@/components/dashboard/OwnerOverview";
import CustomerOverview from "@/components/dashboard/CustomerOverview";

export default function DashboardHome() {
  const { data } = useSession();
  const user = data?.user;
  const role = user?.role || "customer";

  return (
    <div>
      <h1 className="text-2xl font-bold md:text-3xl">Welcome back, {user?.name}</h1>
      <p className="mt-1 mb-6 opacity-70">Here is a quick look at your activity.</p>
      {role === "admin" ? <AdminOverview /> : role === "owner" ? <OwnerOverview /> : <CustomerOverview />}
    </div>
  );
}