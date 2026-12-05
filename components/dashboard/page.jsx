"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { NAV } from "@/lib/dashboard-nav";

export default function DashboardHome() {
  const { data } = useSession();
  const user = data?.user;
  const role = user?.role || "customer";
  const items = (NAV[role] || NAV.customer).filter((i) => i.href !== "/dashboard");

  return (
    <div>
      <h1 className="text-2xl font-bold md:text-3xl">Welcome back, {user?.name}</h1>
      <p className="mt-1 mb-8 opacity-70">Use the shortcuts below or the sidebar to get started.</p>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-4 rounded-box border border-base-300 bg-base-100 p-5 shadow-sm transition hover:border-primary"
          >
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-primary/10 text-xl text-primary">
              <Icon />
            </span>
            <span className="font-semibold">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}