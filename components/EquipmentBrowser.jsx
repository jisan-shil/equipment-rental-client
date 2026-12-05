"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { CATEGORY_NAMES, RENTAL_TYPES } from "@/lib/constants";
import EquipmentCard, { EquipmentCardSkeleton } from "./EquipmentCard";

const LIMIT = 9;

export default function EquipmentBrowser() {
  const params = useSearchParams();
  const [text, setText] = useState({
    search: params.get("search") || "",
    minPrice: "",
    maxPrice: "",
  });
  const [filters, setFilters] = useState({
    ...text,
    category: params.get("category") || "",
    rentalType: "",
    availability: "",
    sort: "newest",
  });
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // debounce typing fields
  useEffect(() => {
    const t = setTimeout(() => {
      setFilters((f) =>
        f.search === text.search && f.minPrice === text.minPrice && f.maxPrice === text.maxPrice
          ? f
          : { ...f, ...text }
      );
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [text]);

  // fetch from the backend whenever filters or page change
  useEffect(() => {
    let cancelled = false;
    const qs = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => v && qs.set(k, v));
    qs.set("page", page);
    qs.set("limit", LIMIT);

    setLoading(true);
    setError("");
    api(`/equipment?${qs.toString()}`, { auth: false })
      .then((d) => !cancelled && setData(d))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [filters, page]);

  const update = (key, value) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  };

  const reset = () => {
    setText({ search: "", minPrice: "", maxPrice: "" });
    setFilters({ search: "", minPrice: "", maxPrice: "", category: "", rentalType: "", availability: "", sort: "newest" });
    setPage(1);
  };

  const start = Math.max(1, Math.min(page - 2, data.pages - 4));
  const end = Math.min(data.pages, start + 4);
  const numbers = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold md:text-4xl">All Equipment</h1>
        <p className="mt-2 opacity-70">Search, filter and sort approved equipment available for rent.</p>
      </div>

      <div className="mb-8 grid gap-4 rounded-box border border-base-300 bg-base-100 p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <input
          value={text.search}
          onChange={(e) => setText((t) => ({ ...t, search: e.target.value }))}
          placeholder="Search by name or location"
          className="input w-full sm:col-span-2 lg:col-span-2"
        />
        <select value={filters.category} onChange={(e) => update("category", e.target.value)} className="select w-full">
          <option value="">All categories</option>
          {CATEGORY_NAMES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={filters.rentalType} onChange={(e) => update("rentalType", e.target.value)} className="select w-full">
          <option value="">Any rental type</option>
          {RENTAL_TYPES.map((r) => <option key={r}>{r}</option>)}
        </select>
        <input
          type="number" min="0" value={text.minPrice}
          onChange={(e) => setText((t) => ({ ...t, minPrice: e.target.value }))}
          placeholder="Min price ($)" className="input w-full"
        />
        <input
          type="number" min="0" value={text.maxPrice}
          onChange={(e) => setText((t) => ({ ...t, maxPrice: e.target.value }))}
          placeholder="Max price ($)" className="input w-full"
        />
        <select value={filters.availability} onChange={(e) => update("availability", e.target.value)} className="select w-full">
          <option value="">Any availability</option>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>
        <select value={filters.sort} onChange={(e) => update("sort", e.target.value)} className="select w-full">
          <option value="newest">Recently added</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
        <button onClick={reset} className="btn btn-outline sm:col-span-2 lg:col-span-4">
          Reset filters
        </button>
      </div>

      {error && <div role="alert" className="alert alert-error mb-6">{error}</div>}

      <p className="mb-4 text-sm opacity-70">{data.total} result(s)</p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: LIMIT }).map((_, i) => <EquipmentCardSkeleton key={i} />)
          : data.items.map((item) => <EquipmentCard key={item._id} item={item} />)}
      </div>

      {!loading && !error && data.items.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-lg font-semibold">No equipment found</p>
          <p className="opacity-70">Try changing or resetting your filters.</p>
        </div>
      )}

      {data.pages > 1 && (
        <div className="mt-10 flex justify-center">
          <div className="join">
            <button className="btn join-item" disabled={page === 1} onClick={() => setPage(page - 1)}>«</button>
            {numbers.map((n) => (
              <button key={n} onClick={() => setPage(n)} className={`btn join-item ${n === page ? "btn-primary" : ""}`}>
                {n}
              </button>
            ))}
            <button className="btn join-item" disabled={page === data.pages} onClick={() => setPage(page + 1)}>»</button>
          </div>
        </div>
      )}
    </div>
  );
}