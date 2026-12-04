"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { uploadToImgbb } from "@/lib/imgbb";

function validatePassword(pw) {
  if (pw.length < 6) return "Password must be at least 6 characters long";
  if (!/[A-Z]/.test(pw)) return "Password must contain an uppercase letter";
  if (!/[a-z]/.test(pw)) return "Password must contain a lowercase letter";
  return null;
}

export default function RegisterForm() {
  const router = useRouter();
  const [photo, setPhoto] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      setPhoto(await uploadToImgbb(file));
      toast.success("Photo uploaded");
    } catch {
      toast.error("Photo upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = form.get("password");

    const pwError = validatePassword(password);
    if (pwError) return toast.error(pwError);
    if (!photo.trim()) return toast.error("Please add a photo link or upload one");

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: form.get("name"),
      email: form.get("email"),
      password,
      image: photo.trim(),
      role: form.get("role"),
    });
    setLoading(false);
    if (error) return toast.error(error.message || "Registration failed");

    clearToken();
    toast.success("Registration successful");
    router.push("/");
    router.refresh();
  };

  const handleGoogle = async () => {
    clearToken();
    await authClient.signIn.social({ provider: "google", callbackURL: "/" });
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-lg items-center px-4 py-12">
      <div className="w-full rounded-box border border-base-300 bg-base-100 p-8 shadow-sm">
        <h1 className="text-3xl font-bold">Create your account</h1>
        <p className="mt-1 mb-6 text-sm opacity-70">Rent or list equipment in minutes.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Name</span>
            <input name="name" required placeholder="Your full name" className="input w-full" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input name="email" type="email" required placeholder="you@example.com" className="input w-full" />
          </label>

          <div>
            <span className="mb-1 block text-sm font-medium">Photo</span>
            <input
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              placeholder="Paste an image link or upload below"
              className="input w-full"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="file-input mt-2 w-full"
            />
            {uploading && <p className="mt-1 text-xs opacity-70">Uploading...</p>}
          </div>

          <label className="block">
            <span className="mb-1 block text-sm font-medium">Password</span>
            <input name="password" type="password" required placeholder="Min 6 chars, upper and lower case" className="input w-full" />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium">I want to</span>
            <select name="role" defaultValue="customer" className="select w-full">
              <option value="customer">Rent equipment (Customer)</option>
              <option value="owner">List my equipment (Owner)</option>
            </select>
          </label>

          <button disabled={loading || uploading} className="btn btn-primary w-full">
            {loading ? <span className="loading loading-spinner" /> : "Register"}
          </button>
        </form>

        <div className="divider text-sm">OR</div>
        <button onClick={handleGoogle} className="btn btn-outline w-full">
          <FcGoogle size={20} /> Continue with Google
        </button>

        <p className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}