"use client";

import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useSession } from "@/lib/auth-client";
import { UNIT } from "@/lib/constants";

export function EquipmentCardSkeleton() {
  return (
    <div className="card h-full overflow-hidden border border-base-300 bg-base-100">
      <div className="skeleton h-52 w-full rounded-none" />
      <div className="card-body gap-3 p-5">
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-6 w-3/4" />
        <div className="skeleton h-4 w-1/3" />
        <div className="skeleton mt-4 h-8 w-full" />
      </div>
    </div>
  );
}

export default function EquipmentCard({ item }) {
  const { data } = useSession();
  const detailsPath = `/equipment/${item._id}`;
  const href = data?.user
    ? detailsPath
    : `/login?redirect=${encodeURIComponent(detailsPath)}`;
  const available = item.quantity > 0;

  return (
    <div className="card h-full overflow-hidden border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <figure className="h-52 w-full bg-base-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
      </figure>
      <div className="card-body gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="badge badge-outline badge-sm">{item.category}</span>
          <span className={`badge badge-sm ${available ? "badge-success" : "badge-error"}`}>
            {available ? `${item.quantity} available` : "Unavailable"}
          </span>
        </div>
        <h3 className="line-clamp-1 text-lg font-bold">{item.name}</h3>
        <p className="flex items-center gap-1.5 text-sm opacity-70">
          <FaMapMarkerAlt className="text-primary" /> {item.location}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <span className="text-2xl font-extrabold text-primary">${item.price}</span>
            <span className="text-sm opacity-70"> / {UNIT[item.rentalType]}</span>
            <p className="text-xs opacity-60">{item.rentalType} rental</p>
          </div>
          <Link href={href} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}