import { createContext, useContext, useState } from "react";
import { executeBasicAuth } from "../../../services/rest/TodoServices";
import { restClient } from "../../../services/rest/Rest";
import { executeJwtAuth } from "../../../services/rest/AuthenticationServices";

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }) => {
   const [isAuthenticated, setIsAuthenticated] = useState(false);
   const [username, setUsername] = useState("");
   const [token, setToken] = useState(null);
   // const login = (username, password) => {
   //    if (username === "bozdemir" && password === "test") {
   //       setIsAuthenticated(true);
   //       setUsername(username);
   //       return true;
   //    } else {
   //       setIsAuthenticated(false);
   //       setUsername("");
   //       return false;
   //    }
   // };

   // const login = async (username, password) => {
   //    const baToken = "Basic " + window.btoa(username + ":" + password);
   //    try {
   //       const response = await executeBasicAuth(baToken);
   //       if (response.status == 200) {
   //          restClient.interceptors.request.use((config) => {
   //             config.headers.Authorization = baToken;
   //             return config;
   //          });
   //          setIsAuthenticated(true);
   //          setUsername(username);
   //          setToken(baToken);
   //          return true;
   //       } else {
   //          logout();
   //          return false;
   //       }
   //    } catch (error) {
   //       logout();
   //       return false;
   //    }
   // };

   const login = async (username, password) => {
      try {
         const response = await executeJwtAuth(username, password);
         if (response.status == 200) {
            const jwtToken = "Bearer " + response.data.token;
            restClient.interceptors.request.use((config) => {
               config.headers.Authorization = jwtToken;
               return config;
            });
            setIsAuthenticated(true);
            setUsername(username);
            setToken(jwtToken);
            return true;
         } else {
            logout();
            return false;
         }
      } catch (error) {
         logout();
         return false;
      }
   };

   const logout = () => {
      setIsAuthenticated(false);
      setUsername("");
      setToken(null);
   };

   return (
      <AuthContext.Provider
         value={{ isAuthenticated, username, token, login, logout }}
      >
         {children}
      </AuthContext.Provider>
   );
};

export default AuthProvider;
