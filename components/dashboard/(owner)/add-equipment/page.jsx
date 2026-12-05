"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import EquipmentForm from "@/components/dashboard/EquipmentForm";

export default function AddEquipmentPage() {
  const router = useRouter();

  const handleSubmit = async (body) => {
    await api("/equipment", { method: "POST", body });
    toast.success("Equipment submitted for admin approval");
    router.push("/dashboard/my-equipment");
  };

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">Add Equipment</h1>
      <EquipmentForm onSubmit={handleSubmit} submitLabel="Add Equipment" />
    </div>
  );
}