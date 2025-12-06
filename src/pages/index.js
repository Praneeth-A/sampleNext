import { useEffect } from "react";
import { useRouter } from "next/router";
import MainLayout from "@/layout/MainLayout";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useCounter } from "@/hooks/useCounter";
import { useGlobalState } from "@/context/GlobalStateContext";
import { formatGreeting } from "@/lib/format";
import { fetchSampleMessage } from "@/services/exampleService";

export default function Home({ serverMessage }) {
  const { count, increment, decrement } = useCounter();
  const { theme, toggleTheme, currentUser } = useGlobalState();
  const router = useRouter();

  // Redirect to login if not logged in
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    }
  }, [currentUser, router]);

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto py-10">
        <div className="flex gap-6">
          <Sidebar />

          <div className="flex-1 space-y-8">
            <Header />

            <section className="space-y-4">
              <h1 className="text-3xl font-bold">
                {formatGreeting(currentUser || "Guest")} 👋
              </h1>
              <p className="text-slate-300">
                This is the home page. You reached here after login.  
                Using the sidebar, you can navigate between <strong>Home</strong> and <strong>Profile</strong>.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold">Global Theme State (Context)</h2>
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-800">
                <span>
                  Current theme: <span className="font-mono">{theme}</span>
                </span>
                <button
                  onClick={toggleTheme}
                  className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-sm font-medium"
                >
                  Toggle Theme
                </button>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold">Local Counter (Custom Hook)</h2>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800">
                <button
                  onClick={decrement}
                  className="px-3 py-1 rounded-lg border border-slate-600 hover:bg-slate-700"
                >
                  -
                </button>
                <span className="text-2xl font-semibold w-10 text-center">
                  {count}
                </span>
                <button
                  onClick={increment}
                  className="px-3 py-1 rounded-lg border border-slate-600 hover:bg-slate-700"
                >
                  +
                </button>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold">Server Data (Service + API client)</h2>
              <div className="p-4 rounded-xl bg-slate-800">
                <p className="text-sm text-slate-400 mb-1">
                  Fetched at build time (getStaticProps):
                </p>
                <p className="font-mono text-sm">{serverMessage}</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export async function getStaticProps() {
  const serverMessage = await fetchSampleMessage();

  return {
    props: {
      serverMessage,
    },
  };
}
