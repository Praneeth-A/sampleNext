import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import MainLayout from "@/layout/MainLayout";
import Sidebar from "@/components/Sidebar";
import { useGlobalState } from "@/context/GlobalStateContext";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { currentUser } = useGlobalState();

  const [users, setUsers] = useState([]);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (currentUser.role !== "admin") {
      // redirect non-admins
      if (currentUser.role === "seller") router.push("/seller");
      else router.push("/");
    } else {
      loadUsers();
      loadMovies();
    }
  }, [currentUser, router]);

  const loadUsers = async () => {
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setUsers([]);
    }
  };

  const loadMovies = async () => {
    try {
      const res = await fetch("/api/movies");
      const data = await res.json();
      setMovies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setMovies([]);
    }
  };

  const handleDeleteUser = async (username) => {
    const confirmed = window.confirm(`Delete user "${username}"?`);
    if (!confirmed) return;

    try {
      const res = await fetch("/api/admin/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Delete failed.");
        return;
      }
      await loadUsers();
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  const handleDeleteMovie = async (id) => {
    const confirmed = window.confirm("Delete this movie?");
    if (!confirmed) return;

    try {
      const res = await fetch("/api/movies", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Delete failed.");
        return;
      }
      await loadMovies();
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto py-10">
        <div className="flex gap-6">
          <Sidebar />

          <div className="flex-1 space-y-8">
            <div>
              <h1 className="text-2xl font-semibold mb-2">Admin Dashboard</h1>
              <p className="text-sm text-slate-400">
                See and delete sellers, seller movies, and users.
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Users</h2>
              {users.length === 0 ? (
                <p className="text-sm text-slate-400">No users yet.</p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-800">
                  <table className="min-w-full text-sm">
                    <thead className="bg-slate-900">
                      <tr>
                        <th className="px-3 py-2 text-left">Username</th>
                        <th className="px-3 py-2 text-left">Role</th>
                        <th className="px-3 py-2 text-left">Created</th>
                        <th className="px-3 py-2 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u._id} className="border-t border-slate-800">
                          <td className="px-3 py-2">{u.username}</td>
                          <td className="px-3 py-2">{u.role}</td>
                          <td className="px-3 py-2 text-xs text-slate-400">
                            {u.createdAt
                              ? new Date(u.createdAt).toLocaleString()
                              : "-"}
                          </td>
                          <td className="px-3 py-2">
                            <button
                              onClick={() => handleDeleteUser(u.username)}
                              className="px-2 py-1 text-xs rounded-lg border border-red-600 text-red-300 hover:bg-red-900/40"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Movies</h2>
              {movies.length === 0 ? (
                <p className="text-sm text-slate-400">No movies yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {movies.map((m) => (
                    <div
                      key={m._id}
                      className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 flex flex-col gap-2"
                    >
                      <div className="w-full h-32 rounded-lg bg-slate-800 overflow-hidden flex items-center justify-center text-xs text-slate-500">
                        <img
                          src={m.imageUrl}
                          alt={m.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold">{m.name}</h3>
                        <p className="text-xs text-slate-400">
                          City: {m.city}
                        </p>
                        <p className="text-xs text-slate-500">
                          Seller: {m.sellerUsername}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteMovie(m._id)}
                        className="mt-1 px-2 py-1 text-xs rounded-lg border border-red-600 text-red-300 hover:bg-red-900/40"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
