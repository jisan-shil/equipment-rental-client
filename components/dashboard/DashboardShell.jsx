"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaBars, FaSignOutAlt, FaTools } from "react-icons/fa";
import { signOut, useSession } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { NAV } from "@/lib/dashboard-nav";
import ThemeToggle from "../ThemeToggle";

export default function DashboardShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data } = useSession();
  const user = data?.user;
  const role = user?.role || "customer";
  const items = NAV[role] || NAV.customer;

  const closeDrawer = () => {
    const el = document.getElementById("dash-drawer");
    if (el) el.checked = false;
  };

  const handleLogout = async () => {
    await signOut();
    clearToken();
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  };

  return (
    <div className="drawer lg:drawer-open">
      <input id="dash-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex min-h-screen flex-col bg-base-200">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-base-300 bg-base-100 px-4 py-3">
          <label htmlFor="dash-drawer" className="btn btn-ghost btn-square lg:hidden" aria-label="Open menu">
            <FaBars />
          </label>
          <p className="hidden font-semibold capitalize lg:block">{role} dashboard</p>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className="btn btn-ghost btn-sm">Home</Link>
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user?.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "U")}`}
                alt={user?.name || "user"}
                className="h-9 w-9 rounded-full object-cover"
              />
              <div className="hidden text-sm leading-tight sm:block">
                <p className="font-semibold">{user?.name}</p>
                <p className="text-xs capitalize opacity-60">{role}</p>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>

      <div className="drawer-side z-40">
        <label htmlFor="dash-drawer" aria-label="close sidebar" className="drawer-overlay" />
        <aside className="flex min-h-full w-64 flex-col bg-neutral p-4 text-neutral-content">
          <Link href="/" className="mb-8 flex items-center gap-2 px-2 text-xl font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content">
              <FaTools />
            </span>
            GearHive
          </Link>
          <nav className="flex-1 space-y-1">
            {items.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={closeDrawer}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active ? "bg-primary text-primary-content" : "hover:bg-white/10"
                  }`}
                >
                  <Icon /> {label}
                </Link>
              );
            })}
          </nav>
          <button
            onClick={handleLogout}
            className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-white/10"
          >
            <FaSignOutAlt /> Logout
          </button>
        </aside>
      </div>
    </div>
  );
}