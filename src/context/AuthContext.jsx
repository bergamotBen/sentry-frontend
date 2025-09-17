import { createContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      setUser({ token, name: "Demo", email: "demo@example.com" }); // A simple user object
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    if (email === "demo@example.com" && password === "password") {
      const demoToken = "hardcoded-demo-token";
      localStorage.setItem("authToken", demoToken);

      setUser({
        token: demoToken,
        name: "Demo User",
        email: "demo@example.com",
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
