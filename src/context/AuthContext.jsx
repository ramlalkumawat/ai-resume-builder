// Auth context provides a safe dummy login flow for learning routing and protected pages.
import { createContext, useContext, useMemo, useState } from "react";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadFromStorage("resume_builder_user", null));
  const [isLoading, setIsLoading] = useState(false);

  async function login({ name, email }) {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const nextUser = { name: name || "Resume Creator", email };
    setUser(nextUser);
    saveToStorage("resume_builder_user", nextUser);
    setIsLoading(false);
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("resume_builder_user");
  }

  const value = useMemo(() => ({ isLoading, login, logout, user }), [isLoading, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
