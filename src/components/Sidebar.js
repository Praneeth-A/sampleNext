import Link from "next/link";
import { useRouter } from "next/router";
import { useGlobalState } from "@/context/GlobalStateContext";

export default function Sidebar() {
  const router = useRouter();
  const { currentUser, setCurrentUser } = useGlobalState();

  const role = currentUser?.role;

  let navItems = [];

  if (!currentUser) {
    // Not logged in – show auth links
    navItems = [
      { href: "/login", label: "Login" },
      { href: "/signup", label: "Sign up" },
    ];
  } else if (role === "admin") {
    navItems = [
      { href: "/admin", label: "Admin Dashboard" },
      { href: "/profile", label: "Profile" },
    ];
  } else if (role === "seller") {
    navItems = [
      { href: "/seller", label: "Seller Home" },
      { href: "/profile", label: "Profile" },
    ];
  } else {
    // user
    navItems = [
      { href: "/", label: "Home" },
      { href: "/profile", label: "Profile" },
    ];
  }

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/login");
  };

  return (
    <aside className="w-48 shrink-0 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
      <h2 className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
        Menu
      </h2>
      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = router.pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <span
                className={`block px-3 py-2 text-sm rounded-xl cursor-pointer ${
                  isActive
                    ? "bg-indigo-500/90 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {currentUser && (
        <button
          onClick={handleLogout}
          className="mt-4 w-full px-3 py-2 text-sm rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800"
        >
          Logout
        </button>
      )}
    </aside>
  );
}
