
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("clubsphere-user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password, role) => {
    if (!email.trim() || !password.trim()) {
      return { success: false, message: "Please enter email and password." };
    }

    const newUser = {
      email,
      role,
      name: email.split("@")[0],
    };

    setUser(newUser);
    localStorage.setItem("clubsphere-user", JSON.stringify(newUser));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("clubsphere-user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
