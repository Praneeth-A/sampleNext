import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import MainLayout from "@/layout/MainLayout";
import Sidebar from "@/components/Sidebar";
import { useGlobalState } from "@/context/GlobalStateContext";

const CITIES = ["Hyderabad", "Chennai", "Bengaluru", "Delhi", "Mumbai"];

export default function SellerHomePage() {
  const router = useRouter();
  const { currentUser } = useGlobalState();

  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [city, setCity] = useState("");
  const [movies, setMovies] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (currentUser.role !== "seller") {
      if (currentUser.role === "admin") router.push("/admin");
      else router.push("/");
    } else {
      loadMovies(currentUser.username);
    }
  }, [currentUser, router]);

  const loadMovies = async (sellerUsername) => {
    try {
      const res = await fetch(
        `/api/movies?seller=${encodeURIComponent(sellerUsername)}`
      );
      const data = await res.json();
      setMovies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setMovies([]);
    }
  };

  const resetForm = () => {
    setName("");
    setImageUrl("");
    setCity("");
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return;

    if (!name || !imageUrl || !city) {
      setError("All fields are required.");
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      if (editingId) {
        const res = await fetch("/api/movies", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editingId, name, imageUrl, city }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Update failed.");
          setIsSaving(false);
          return;
        }
      } else {
        const res = await fetch("/api/movies", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            imageUrl,
            city,
            sellerUsername: currentUser.username,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Create failed.");
          setIsSaving(false);
          return;
        }
      }

      await loadMovies(currentUser.username);
      resetForm();
      setIsSaving(false);
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
      setIsSaving(false);
    }
  };

  const handleEdit = (movie) => {
    setEditingId(movie._id);
    setName(movie.name);
    setImageUrl(movie.imageUrl);
    setCity(movie.city);
    setError("");
  };

  const handleDelete = async (id) => {
    if (!currentUser) return;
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
      await loadMovies(currentUser.username);
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  };

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto py-10">
        <div className="flex gap-6">
          <Sidebar />

          <div className="flex-1 space-y-6">
            <div>
              <h1 className="text-2xl font-semibold mb-2">Seller Dashboard</h1>
              <p className="text-sm text-slate-400">
                Create, update, delete and see your movies.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
              <h2 className="text-lg font-semibold">
                {editingId ? "Edit movie" : "Add new movie"}
              </h2>

              <div>
                <label className="block text-sm mb-1">Movie name</label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Image URL</label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm mb-1">City</label>
                <select
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">Choose a city</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p className="text-sm text-red-400 bg-red-950/40 border border-red-800 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 text-sm font-medium"
                >
                  {isSaving
                    ? editingId
                      ? "Saving..."
                      : "Creating..."
                    : editingId
                    ? "Save changes"
                    : "Create movie"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 rounded-lg border border-slate-700 text-sm text-slate-300 hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Your movies</h2>
              {movies.length === 0 ? (
                <p className="text-sm text-slate-400">
                  No movies yet. Add one using the form above.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {movies.map((m) => (
                    <div
                      key={m._id}
                      className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 flex gap-3"
                    >
                      <div className="w-16 h-20 rounded-lg bg-slate-800 overflow-hidden flex items-center justify-center text-xs text-slate-500">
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
                        <div className="mt-2 flex gap-2">
                          <button
                            onClick={() => handleEdit(m)}
                            className="px-2 py-1 text-xs rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(m._id)}
                            className="px-2 py-1 text-xs rounded-lg border border-red-600 text-red-300 hover:bg-red-900/40"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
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
