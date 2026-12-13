import React, {createContext, useState} from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("userInfo");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData) => {
    const innerUser = userData?.user || userData;
    const normalizedUser = {
      ...userData,
      ...innerUser,
      name:
        innerUser?.name ||
        innerUser?.username ||
        userData?.name ||
        userData?.username ||
        "",
    };

    setUser(normalizedUser);
    localStorage.setItem("userInfo", JSON.stringify(normalizedUser));
  };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("userInfo");
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>

    )
}