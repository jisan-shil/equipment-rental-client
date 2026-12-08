"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import Loader from "@/components/Loader";

export default function FavoritesPage() {
  const { data: favorites, loading, error, reload } = useApi("/favorites");

  const remove = async (equipmentId) => {
    try {
      await api(`/favorites/${equipmentId}`, { method: "DELETE" });
      toast.success("Removed from favorites");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">Favorites</h1>
      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Equipment</th><th>Category</th><th>Rental Price</th>
              <th>Location</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {favorites.map(({ _id, equipmentId, equipment: e }) => (
              <tr key={_id}>
                <td>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={e.image} alt={e.name} className="h-12 w-12 rounded-lg object-cover" />
                    <span className="font-semibold">{e.name}</span>
                  </div>
                </td>
                <td>{e.category}</td>
                <td>${e.price} / {e.rentalType}</td>
                <td>{e.location}</td>
                <td>
                  <div className="flex gap-2">
                    <Link href={`/equipment/${equipmentId}`} className="btn btn-xs btn-outline">View Details</Link>
                    <button onClick={() => remove(equipmentId)} className="btn btn-xs btn-error">Remove Favorite</button>
                  </div>
                </td>
              </tr>
            ))}
            {favorites.length === 0 && (
              <tr><td colSpan={5} className="py-10 text-center opacity-70">No favorites yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}