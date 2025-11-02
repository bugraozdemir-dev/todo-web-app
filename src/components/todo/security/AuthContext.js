import { createContext, useContext, useState } from "react";

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }) => {
   const [isAuthenticated, setIsAuthenticated] = useState(false);
   const [username, setUsername] = useState("");
   const login = (username, password) => {
      if (username === "bozdemir" && password === "test") {
         setIsAuthenticated(true);
         setUsername(username);
         return true;
      } else {
         setIsAuthenticated(false);
         setUsername("");
         return false;
      }
   };

   const logout = () => {
      setIsAuthenticated(false);
   };

   return (
      <AuthContext.Provider
         value={{ isAuthenticated, username, login, logout }}
      >
         {children}
      </AuthContext.Provider>
   );
};

export default AuthProvider;
