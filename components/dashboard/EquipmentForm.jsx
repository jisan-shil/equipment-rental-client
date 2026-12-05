"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { uploadToImgbb } from "@/lib/imgbb";
import { CATEGORY_NAMES, RENTAL_TYPES } from "@/lib/constants";
import { useSession } from "@/lib/auth-client";
import StatusBadge from "../StatusBadge";

const CONDITIONS = ["New", "Like New", "Good", "Fair"];

export default function EquipmentForm({ initial, onSubmit, submitLabel }) {
  const { data } = useSession();
  const user = data?.user;
  const [image, setImage] = useState(initial?.image || "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const owner = initial?.owner || { name: user?.name, email: user?.email };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      setImage(await uploadToImgbb(file));
      toast.success("Image uploaded");
    } catch {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return toast.error("Please upload an equipment image");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    body.image = image;
    setSaving(true);
    try {
      await onSubmit(body);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const field = "block";
  const label = "mb-1 block text-sm font-medium";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-box border border-base-300 bg-base-100 p-6 shadow-sm md:grid-cols-2">
      <label className={field}>
        <span className={label}>Equipment Name</span>
        <input name="name" required defaultValue={initial?.name} className="input w-full" />
      </label>
      <label className={field}>
        <span className={label}>Category</span>
        <select name="category" required defaultValue={initial?.category || ""} className="select w-full">
          <option value="" disabled>Select category</option>
          {CATEGORY_NAMES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className={`${field} md:col-span-2`}>
        <span className={label}>Description</span>
        <textarea name="description" required rows={4} defaultValue={initial?.description} className="textarea w-full" />
      </label>
      <label className={field}>
        <span className={label}>Location</span>
        <input name="location" required defaultValue={initial?.location} placeholder="City, area" className="input w-full" />
      </label>
      <label className={field}>
        <span className={label}>Rental Price (USD)</span>
        <input name="price" type="number" min="1" step="0.01" required defaultValue={initial?.price} className="input w-full" />
      </label>
      <label className={field}>
        <span className={label}>Rental Type</span>
        <select name="rentalType" required defaultValue={initial?.rentalType || ""} className="select w-full">
          <option value="" disabled>Select rental type</option>
          {RENTAL_TYPES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>
      <label className={field}>
        <span className={label}>Available Quantity</span>
        <input name="quantity" type="number" min="0" step="1" required defaultValue={initial?.quantity} className="input w-full" />
      </label>
      <label className={field}>
        <span className={label}>Equipment Condition</span>
        <select name="condition" required defaultValue={initial?.condition || ""} className="select w-full">
          <option value="" disabled>Select condition</option>
          {CONDITIONS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className={field}>
        <span className={label}>Brand</span>
        <input name="brand" required defaultValue={initial?.brand} className="input w-full" />
      </label>
      <label className={field}>
        <span className={label}>Model</span>
        <input name="model" required defaultValue={initial?.model} className="input w-full" />
      </label>

      <div className="md:col-span-2">
        <span className={label}>Equipment Image</span>
        <input type="file" accept="image/*" onChange={handleUpload} className="file-input w-full" />
        {uploading && <p className="mt-1 text-xs opacity-70">Uploading...</p>}
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="preview" className="mt-3 h-40 w-64 rounded-lg object-cover" />
        )}
      </div>

      <label className={`${field} md:col-span-2`}>
        <span className={label}>Rental Terms and Conditions</span>
        <textarea name="terms" required rows={4} defaultValue={initial?.terms} className="textarea w-full" />
      </label>

      <div>
        <span className={label}>Status</span>
        <StatusBadge status={initial?.status || "pending"} />
      </div>
      <div>
        <span className={label}>Owner Information</span>
        <p className="text-sm">{owner.name} ({owner.email})</p>
      </div>

      <button disabled={saving || uploading} className="btn btn-primary md:col-span-2">
        {saving ? <span className="loading loading-spinner" /> : submitLabel}
      </button>
    </form>
  );
}