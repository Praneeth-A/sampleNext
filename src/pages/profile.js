import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import MainLayout from "@/layout/MainLayout";
import Sidebar from "@/components/Sidebar";
import { useGlobalState } from "@/context/GlobalStateContext";

export default function ProfilePage() {
  const router = useRouter();
  const { currentUser, setCurrentUser } = useGlobalState();

  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else {
      setNewUsername(currentUser.username);
    }
  }, [currentUser, router]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!newUsername || !newPassword) {
      setError("Both fields are required.");
      return;
    }

    setIsUpdating(true);

    try {
      const res = await fetch("/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentUsername: currentUser.username,
          newUsername,
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Update failed.");
        setIsUpdating(false);
        return;
      }

      setCurrentUser((prev) =>
        prev ? { ...prev, username: data.username } : null
      );
      setMessage("Profile updated successfully.");
      setIsUpdating(false);
      setNewPassword("");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!currentUser) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete your account? This cannot be undone."
    );
    if (!confirmed) return;

    setError("");
    setMessage("");
    setIsDeleting(true);

    try {
      const res = await fetch("/api/auth/profile", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: currentUser.username }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Delete failed.");
        setIsDeleting(false);
        return;
      }

      setCurrentUser(null);
      setIsDeleting(false);
      router.push("/signup");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setIsDeleting(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/login");
  };

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto py-10">
        <div className="flex gap-6">
          <Sidebar />

          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold mb-2">Profile</h1>
                <p className="text-sm text-slate-400">
                  Update your username and password, or delete your account.
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-2 text-xs rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                Logout
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4 max-w-md">
              <div>
                <label className="block text-sm mb-1">Username</label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm mb-1">New Password</label>
                <input
                  type="password"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              {error && (
                <p className="text-sm text-red-400 bg-red-950/40 border border-red-800 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              {message && (
                <p className="text-sm text-emerald-400 bg-emerald-950/40 border border-emerald-800 rounded-lg px-3 py-2">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={isUpdating}
                className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 text-sm font-medium"
              >
                {isUpdating ? "Updating..." : "Update Profile"}
              </button>
            </form>

            <div className="max-w-md pt-4 border-t border-slate-800 mt-6">
              <h2 className="text-sm font-semibold mb-2 text-red-400">
                Danger zone
              </h2>
              <p className="text-xs text-slate-400 mb-3">
                Deleting your account will remove your user record and any
                associated data.
              </p>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg border border-red-500 text-red-300 hover:bg-red-900/40 disabled:opacity-60 text-sm font-medium"
              >
                {isDeleting ? "Deleting..." : "Delete account"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
