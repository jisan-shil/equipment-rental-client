"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import Loader from "./Loader";

export default function RequireAuth({ roles, children }) {
  const { data, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const user = data?.user;
  const role = user?.role || "customer";
  const allowed = !roles || roles.includes(role);

  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    else if (!allowed) router.replace("/dashboard");
  }, [isPending, user, allowed, router, pathname]);

  if (isPending || !user || !allowed) return <Loader />;
  return children;
}