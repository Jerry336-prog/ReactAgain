import React, { useEffect, useState } from "react";
import { Search, Pencil, Trash2, Plus } from "lucide-react";

// Dummy data — replace with real API/Supabase query.
// const initialUsers = [
//   { id: "USR-001", name: "Amara Okafor", email: "amara@example.com", role: "User" },
//   { id: "USR-002", name: "Tunde Bakare", email: "tunde@example.com", role: "User" },
//   { id: "USR-003", name: "Chinedu Jeremiah", email: "chinedu@aurelia.app", role: "Admin" },
//   { id: "USR-004", name: "Fatima Yusuf", email: "fatima@example.com", role: "User" },
//   { id: "USR-005", name: "Ibrahim Musa", email: "ibrahim@example.com", role: "Moderator" },
//   { id: "USR-006", name: "Grace Adeyemi", email: "grace@example.com", role: "User" },
//   { id: "USR-007", name: "Emeka Nwosu", email: "emeka@example.com", role: "User" },
//   { id: "USR-008", name: "Zainab Ahmed", email: "zainab@example.com", role: "Admin" },
// ];

const roleStyles = {
  Admin: "text-teal-800 bg-teal-50",
  Moderator: "text-amber-800 bg-amber-50",
  User: "text-neutral-600 bg-neutral-100",
};

export default function AllUsers() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);

  let fetchUsers = async () => {
    try {
      let response = await fetch("https://backendlearning-kfm4.onrender.com/api/users",{
        credentials:"include"
      });
      let data = await response.json();
      setUsers(data);
      console.log("Fetched users:", data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(()=>{
    fetchUsers()
  },[])

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  );

  const handleDelete = async (id) => {
    try {
      let response = await fetch(`http://localhost:4040/api/users/${id}`,{
        method: "DELETE",
        credentials: "include"
      })
      let data = await response.json();
      console.log("Deleted user:", data);
      fetchUsers()
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold text-neutral-900 tracking-tight">
            All users
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            {users.length} total users
          </p>
        </div>
        <button className="flex items-center gap-1.5 text-sm font-medium bg-neutral-900 text-white rounded-md px-3.5 py-2 hover:bg-neutral-800 transition">
          <Plus size={15} />
          Add user
        </button>
      </div>

      <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative max-w-xs">
            <Search
              size={15}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users…"
              className="w-full pl-8 pr-3 py-1.5 text-sm border border-neutral-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700 transition"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="text-left font-medium text-neutral-500 text-xs uppercase tracking-wide px-4 py-2.5">
                  Name
                </th>
                <th className="text-left font-medium text-neutral-500 text-xs uppercase tracking-wide px-4 py-2.5">
                  Email
                </th>
                <th className="text-left font-medium text-neutral-500 text-xs uppercase tracking-wide px-4 py-2.5">
                  Role
                </th>
                <th className="text-right font-medium text-neutral-500 text-xs uppercase tracking-wide px-4 py-2.5">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filtered.map((u) => (
                <tr key={u._id} className="hover:bg-neutral-50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="h-7 w-7 rounded-full bg-neutral-200 text-neutral-700 flex items-center justify-center text-[11px] font-medium shrink-0">
                        {u.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-neutral-900 font-medium">{u.name}</p>
                        <p className="text-[11px] text-neutral-400 font-mono">{u._id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded ${
                        roleStyles[u.role] ?? roleStyles.User
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        className="p-1.5 rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition"
                        aria-label={`Edit ${u.name}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(u._id)}
                        className="p-1.5 rounded-md text-neutral-500 hover:bg-red-50 hover:text-red-700 transition"
                        aria-label={`Delete ${u.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-sm text-neutral-400">
                    No users match "{query}".
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete confirmation */}
      {pendingDelete && (
        <div className="fixed inset-0 bg-neutral-900/30 flex items-center justify-center px-4 z-50">
          <div className="bg-white rounded-lg border border-neutral-200 max-w-sm w-full p-5">
            <p className="text-sm font-medium text-neutral-900">
              Delete {pendingDelete.name}?
            </p>
            <p className="text-sm text-neutral-500 mt-1">
              This action can't be undone.
            </p>
            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setPendingDelete(null)}
                className="text-sm font-medium px-3 py-1.5 rounded-md text-neutral-600 hover:bg-neutral-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(pendingDelete.id)}
                className="text-sm font-medium px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}