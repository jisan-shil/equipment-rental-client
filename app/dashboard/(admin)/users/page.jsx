"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useSession } from "@/lib/auth-client";
import { confirmAction } from "@/lib/alerts";
import { fmtDate } from "@/lib/format";
import Loader from "@/components/Loader";

export default function UsersPage() {
  const { data: session } = useSession();
  const myId = session?.user?.id;
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const { data: users, loading, error, reload } = useApi(`/users?search=${encodeURIComponent(query)}`);

  useEffect(() => {
    const t = setTimeout(() => setQuery(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const changeRole = async (u, role) => {
    if (role === u.role) return;
    const ok = await confirmAction({
      title: `Change role to ${role}?`,
      text: `${u.name} will become ${role}.`,
      confirmText: "Change role",
    });
    if (!ok) return;
    try {
      await api(`/users/${u._id}/role`, { method: "PATCH", body: { role } });
      toast.success("Role updated");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

  const remove = async (u) => {
    const ok = await confirmAction({
      title: "Delete this user?",
      text: `${u.name} (${u.email}) will be removed.`,
      confirmText: "Delete",
    });
    if (!ok) return;
    try {
      await api(`/users/${u._id}`, { method: "DELETE" });
      toast.success("User deleted");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold md:text-3xl">All Users</h1>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or email"
          className="input input-sm w-64"
        />
      </div>
      {error && <div role="alert" className="alert alert-error mb-4">{error}</div>}

      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Registered</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users?.map((u) => {
              const isMe = u._id === myId;
              return (
                <tr key={u._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={u.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}`}
                        alt={u.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <span className="font-semibold">{u.name}{isMe && " (you)"}</span>
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <select
                      value={u.role}
                      disabled={isMe}
                      onChange={(e) => changeRole(u, e.target.value)}
                      className="select select-sm w-32 capitalize"
                    >
                      <option value="customer">Customer</option>
                      <option value="owner">Owner</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td>{u.createdAt ? fmtDate(u.createdAt) : "-"}</td>
                  <td>
                    <button onClick={() => remove(u)} disabled={isMe} className="btn btn-xs btn-error">
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
            {users?.length === 0 && (
              <tr><td colSpan={5} className="py-10 text-center opacity-70">No users found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}