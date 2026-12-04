"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const raw = params.get("redirect") || "/";
  const redirect = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    const { error } = await authClient.signIn.email({
      email: form.get("email"),
      password: form.get("password"),
    });
    setLoading(false);
    if (error) return toast.error(error.message || "Invalid email or password");
    clearToken();
    toast.success("Login successful");
    router.push(redirect);
    router.refresh();
  };

  const handleGoogle = async () => {
    clearToken();
    await authClient.signIn.social({ provider: "google", callbackURL: redirect });
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-box border border-base-300 bg-base-100 p-8 shadow-sm">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="mt-1 mb-6 text-sm opacity-70">Login to manage your rentals.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input name="email" type="email" required placeholder="you@example.com" className="input w-full" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Password</span>
            <input name="password" type="password" required placeholder="Your password" className="input w-full" />
          </label>
          <button disabled={loading} className="btn btn-primary w-full">
            {loading ? <span className="loading loading-spinner" /> : "Login"}
          </button>
        </form>

        <div className="divider text-sm">OR</div>
        <button onClick={handleGoogle} className="btn btn-outline w-full">
          <FcGoogle size={20} /> Continue with Google
        </button>

        <p className="mt-6 text-center text-sm">
          New to GearHive?{" "}
          <Link href="/register" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}