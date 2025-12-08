import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import MainLayout from "@/layout/MainLayout";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useCounter } from "@/hooks/useCounter";
import { useGlobalState } from "@/context/GlobalStateContext";
import { formatGreeting } from "@/lib/format";
import { fetchSampleMessage } from "@/services/exampleService";

const CITIES = ["Hyderabad", "Chennai", "Bengaluru", "Delhi", "Mumbai"];

export default function Home({ serverMessage }) {
  const { count, increment, decrement } = useCounter();
  const { theme, toggleTheme, currentUser } = useGlobalState();
  const router = useRouter();

  const [selectedCity, setSelectedCity] = useState("");
  const [movies, setMovies] = useState([]);
  const [isLoadingMovies, setIsLoadingMovies] = useState(false);

  // Redirect based on role
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (currentUser.role === "seller") {
      router.push("/seller");
    } else if (currentUser.role === "admin") {
      router.push("/admin");
    }
  }, [currentUser, router]);

  const loadMovies = async (city) => {
    if (!city) {
      setMovies([]);
      return;
    }
    setIsLoadingMovies(true);
    try {
      const res = await fetch(`/api/movies?city=${encodeURIComponent(city)}`);
      const data = await res.json();
      setMovies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setMovies([]);
    } finally {
      setIsLoadingMovies(false);
    }
  };

  const handleCityChange = (e) => {
    const city = e.target.value;
    setSelectedCity(city);
    loadMovies(city);
  };

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto py-10">
        <div className="flex gap-6">
          <Sidebar />

          <div className="flex-1 space-y-8">
            <Header />

            <section className="space-y-4">
              <h1 className="text-3xl font-bold">
                {formatGreeting(currentUser?.username || "Guest")} 🎬
              </h1>
              <p className="text-slate-300">
                As a <strong>user</strong>, first select your city, then see all
                movies available from all sellers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold">Select City</h2>
              <div className="flex items-center gap-3">
                <select
                  className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                  value={selectedCity}
                  onChange={handleCityChange}
                >
                  <option value="">Choose a city</option>
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4 space-y-2">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-[0.2em]">
                  Movies in {selectedCity || "—"}
                </h3>
                {isLoadingMovies ? (
                  <p className="text-sm text-slate-400">Loading movies...</p>
                ) : movies.length === 0 && selectedCity ? (
                  <p className="text-sm text-slate-400">
                    No movies for this city yet.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {movies.map((movie) => (
                      <div
                        key={movie._id}
                        className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 flex gap-3"
                      >
                        <div className="w-16 h-20 rounded-lg bg-slate-800 overflow-hidden flex items-center justify-center text-xs text-slate-500">
                          <img
                            src={movie.imageUrl}
                            alt={movie.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold">{movie.name}</h4>
                          <p className="text-xs text-slate-400">
                            City: {movie.city}
                          </p>
                          <p className="text-xs text-slate-500">
                            Seller: {movie.sellerUsername}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Keep original demo sections if you like (theme + counter + server message) */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold">Global Theme State</h2>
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
              <h2 className="text-xl font-semibold">Local Counter</h2>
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
              <h2 className="text-xl font-semibold">Server Data</h2>
              <div className="p-4 rounded-xl bg-slate-800">
                <p className="text-sm text-slate-400 mb-1">
                  Fetched at build time:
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
