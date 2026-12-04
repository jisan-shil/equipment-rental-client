"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaBars, FaTools } from "react-icons/fa";
import { signOut, useSession } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/equipment", label: "All Equipment" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const closeMenu = () => document.activeElement?.blur();

  const handleLogout = async () => {
    await signOut();
    clearToken();
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  };

  const allLinks = user
    ? [...links, { href: "/dashboard", label: "Dashboard" }]
    : links;

  const NavLinks = ({ onClick }) =>
    allLinks.map((l) => (
      <li key={l.href}>
        <Link
          href={l.href}
          onClick={onClick}
          className={pathname === l.href ? "font-semibold text-primary" : ""}
        >
          {l.label}
        </Link>
      </li>
    ));

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <div className="navbar mx-auto max-w-7xl px-4">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <button tabIndex={0} className="btn btn-ghost btn-square" aria-label="Menu">
              <FaBars />
            </button>
            <ul
              tabIndex={0}
              className="menu dropdown-content z-10 mt-3 w-60 rounded-box border border-base-300 bg-base-100 p-2 shadow"
            >
              <NavLinks onClick={closeMenu} />
              {!user && !isPending && (
                <>
                  <li><Link href="/login" onClick={closeMenu}>Login</Link></li>
                  <li><Link href="/register" onClick={closeMenu}>Register</Link></li>
                </>
              )}
              {user && (
                <li><button onClick={handleLogout}>Logout</button></li>
              )}
            </ul>
          </div>
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content">
              <FaTools />
            </span>
            GearHive
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1">
            <NavLinks />
          </ul>
        </div>

        <div className="navbar-end gap-1">
          <ThemeToggle />
          {isPending ? (
            <span className="loading loading-spinner loading-sm" />
          ) : user ? (
            <div className="dropdown dropdown-end">
              <button tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`}
                    alt={user.name}
                  />
                </div>
              </button>
              <ul
                tabIndex={0}
                className="menu dropdown-content z-10 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow"
              >
                <li className="menu-title">
                  <span className="block truncate">{user.name}</span>
                  <span className="block text-xs font-normal capitalize opacity-70">
                    {user.role || "customer"}
                  </span>
                </li>
                <li><Link href="/dashboard" onClick={closeMenu}>Dashboard</Link></li>
                <li><button onClick={handleLogout}>Logout</button></li>
              </ul>
            </div>
          ) : (
            <div className="hidden gap-2 lg:flex">
              <Link href="/login" className="btn btn-ghost">Login</Link>
              <Link href="/register" className="btn btn-primary">Register</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}