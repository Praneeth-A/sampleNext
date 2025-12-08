import { createContext, useContext, useState, useMemo, useEffect } from "react";

const GlobalStateContext = createContext(null);

export function GlobalStateProvider({ children }) {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  
useEffect(() => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}, [theme]);

const [currentUser, setCurrentUser] = useState(null);

  // Load user from localStorage on first mount (for basic persistence)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedUser = window.localStorage.getItem("currentUser");
      if (savedUser) {
        try {
          const parsed = JSON.parse(saved);
          setCurrentUser(parsed);
        } catch {
          // ignore
        }
      }
    }
  }, []);
  
  // Persist user to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (currentUser) {
        window.localStorage.setItem("currentUser", currentUser);
      } else {
        window.localStorage.removeItem("currentUser");
      }
    }
  }, [currentUser]);


const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      currentUser,
      setCurrentUser,
    }),
    [theme,currentUser]
  );

  return (
    <GlobalStateContext.Provider value={value}>
      {children}
    </GlobalStateContext.Provider>
  );
}

export function useGlobalState() {
  const ctx = useContext(GlobalStateContext);
  if (!ctx) {
    throw new Error("useGlobalState must be used within GlobalStateProvider");
  }
  return ctx;
}
