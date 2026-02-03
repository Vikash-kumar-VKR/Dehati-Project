import React, { createContext, useState, useEffect, useContext } from "react";
const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
  // const [user, setUser] = useState(null);
   const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(localStorage.getItem("userToken"));

  // useEffect(() => {
  //   const storedUser = localStorage.getItem("user");
  //   if (token && storedUser) {
  //     setUser(JSON.parse(storedUser));
  //   }
  // }, [token]);
 


  const login = (userData, userToken) => {
    localStorage.setItem("userToken", userToken);
    localStorage.setItem("user", JSON.stringify(userData));
    setToken(userToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user,setUser, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
