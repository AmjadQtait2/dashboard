import { createContext, useContext, useState } from "react";
import { STORAGE_KEYS } from "../utils/constants";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Persistence (استمرارية الجلسة)
  // refresh
  const [username, setUsername] = useState(
    () => localStorage.getItem(STORAGE_KEYS.USERNAME) || null
  );

  const login = (name) => {
    localStorage.setItem(STORAGE_KEYS.USERNAME, name);
    setUsername(name);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.USERNAME);
    setUsername(null);
  };

  return (
    <AuthContext.Provider value={{ username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
