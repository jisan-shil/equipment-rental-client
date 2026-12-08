"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FaHeart, FaRegHeart, FaMapMarkerAlt } from "react-icons/fa";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useSession } from "@/lib/auth-client";
import { UNIT } from "@/lib/constants";
import Loader from "./Loader";
import BookingModal from "./BookingModal";

export default function EquipmentDetails({ id }) {
  const { data: session } = useSession();
  const isCustomer = (session?.user?.role || "customer") === "customer";
  const { data: item, loading, error } = useApi(`/equipment/${id}`);
  const [fav, setFav] = useState(false);
  const [favLoading, setFavLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isCustomer) return;
    api(`/favorites/check/${id}`)
      .then((d) => setFav(d.isFavorite))
      .catch(() => {});
  }, [id, isCustomer]);

  const toggleFav = async () => {
    setFavLoading(true);
    try {
      if (fav) {
        await api(`/favorites/${id}`, { method: "DELETE" });
        toast.success("Removed from favorites");
      } else {
        await api("/favorites", { method: "POST", body: { equipmentId: id } });
        toast.success("Added to favorites");
      }
      setFav(!fav);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setFavLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (error) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="text-lg font-semibold">{error}</p>
        <Link href="/equipment" className="btn btn-primary mt-6">Back to equipment</Link>
      </div>
    );
  }

  const available = item.quantity > 0 && item.status === "approved";
  const info = [
    ["Location", item.location],
    ["Rental Type", item.rentalType],
    ["Available Quantity", item.quantity],
    ["Condition", item.condition],
    ["Brand", item.brand],
    ["Model", item.model],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <Link href="/equipment" className="mb-6 inline-block text-sm font-medium text-primary hover:underline">
        &larr; Back to all equipment
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.name} className="h-80 w-full rounded-box border border-base-300 object-cover lg:h-[28rem]" />

        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="badge badge-outline">{item.category}</span>
            <span className={`badge ${available ? "badge-success" : "badge-error"}`}>
              {available ? "Available" : "Unavailable"}
            </span>
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">{item.name}</h1>
          <p className="mt-2 flex items-center gap-2 opacity-70">
            <FaMapMarkerAlt className="text-primary" /> {item.location}
          </p>
          <p className="mt-5">
            <span className="text-4xl font-extrabold text-primary">${item.price}</span>
            <span className="opacity-70"> / {UNIT[item.rentalType]}</span>
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-box border border-base-300 bg-base-100 p-5">
            {info.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-wide opacity-60">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          {isCustomer ? (
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => setOpen(true)} disabled={!available} className="btn btn-primary btn-lg flex-1">
                Book Now
              </button>
              <button onClick={toggleFav} disabled={favLoading} className="btn btn-outline btn-lg">
                {fav ? <FaHeart className="text-error" /> : <FaRegHeart />}
                {fav ? "Remove Favorite" : "Add to Favorites"}
              </button>
            </div>
          ) : (
            <p className="mt-6 rounded-lg bg-base-200 p-4 text-sm opacity-80">
              Booking and favorites are available to customer accounts only.
            </p>
          )}
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section>
            <h2 className="mb-3 text-xl font-bold">Description</h2>
            <p className="whitespace-pre-line leading-relaxed opacity-80">{item.description}</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-bold">Rental Terms and Conditions</h2>
            <p className="whitespace-pre-line leading-relaxed opacity-80">{item.terms}</p>
          </section>
        </div>
        <aside className="h-fit rounded-box border border-base-300 bg-base-100 p-6">
          <h2 className="mb-4 text-xl font-bold">Owner Information</h2>
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.owner?.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.owner?.name || "O")}`}
              alt={item.owner?.name}
              className="h-14 w-14 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold">{item.owner?.name}</p>
              <p className="text-sm opacity-70">{item.owner?.email}</p>
            </div>
          </div>
        </aside>
      </div>

      {isCustomer && <BookingModal item={item} open={open} onClose={() => setOpen(false)} />}
    </div>
  );
}