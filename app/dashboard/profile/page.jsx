"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useSession } from "@/lib/auth-client";
import { uploadToImgbb } from "@/lib/imgbb";
import Loader from "@/components/Loader";

export default function ProfilePage() {
  const { refetch } = useSession();
  const { data: me, loading, error } = useApi("/users/me");
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  const photo = image ?? me.image ?? "";

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      setImage(await uploadToImgbb(file));
      toast.success("Photo uploaded");
    } catch {
      toast.error("Photo upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setSaving(true);
    try {
      await api("/users/me", {
        method: "PUT",
        body: {
          name: f.get("name"),
          phone: f.get("phone"),
          address: f.get("address"),
          image: photo,
        },
      });
      await refetch();
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">My Profile</h1>
      <div className="rounded-box border border-base-300 bg-base-100 p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(me.name)}`}
            alt={me.name}
            className="h-20 w-20 rounded-full object-cover"
          />
          <div>
            <p className="text-lg font-bold">{me.name}</p>
            <p className="text-sm opacity-70">{me.email}</p>
            <span className="badge badge-primary badge-sm mt-1 capitalize">{me.role}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Name</span>
            <input name="name" defaultValue={me.name} required className="input w-full" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input value={me.email} disabled className="input w-full" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Phone Number</span>
            <input name="phone" defaultValue={me.phone || ""} placeholder="+880..." className="input w-full" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Address</span>
            <input name="address" defaultValue={me.address || ""} placeholder="Your address" className="input w-full" />
          </label>
          <div className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium">Profile Image</span>
            <input
              value={photo}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Image link or upload below"
              className="input w-full"
            />
            <input type="file" accept="image/*" onChange={handleUpload} className="file-input mt-2 w-full" />
          </div>
          <button disabled={saving || uploading} className="btn btn-primary md:col-span-2">
            {saving ? <span className="loading loading-spinner" /> : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}