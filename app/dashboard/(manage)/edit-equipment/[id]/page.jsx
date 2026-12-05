"use client";

import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useSession } from "@/lib/auth-client";
import Loader from "@/components/Loader";
import EquipmentForm from "@/components/dashboard/EquipmentForm";

export default function EditEquipmentPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const { data: item, loading, error } = useApi(`/equipment/${id}`);
  const back =
    session?.user?.role === "admin" ? "/dashboard/all-equipment" : "/dashboard/my-equipment";

  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  const handleSubmit = async (body) => {
    await api(`/equipment/${id}`, { method: "PUT", body });
    toast.success("Equipment updated");
    router.push(back);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">Update Equipment</h1>
      <EquipmentForm initial={item} onSubmit={handleSubmit} submitLabel="Save Changes" />
    </div>
  );
}