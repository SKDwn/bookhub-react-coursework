import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("authUser");

    if (storedUser) {
      setAuthUser(JSON.parse(storedUser));
    }
  }, []);

  function loginUser(user) {
    const userData = {
      id: user.id,
      username: user.username,
      email: user.email,
    };

    localStorage.setItem("authUser", JSON.stringify(userData));
    setAuthUser(userData);
  }

  function logoutUser() {
    localStorage.removeItem("authUser");
    setAuthUser(null);
  }

  const contextValue = {
    authUser,
    isAuthenticated: !!authUser,
    loginUser,
    logoutUser,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}