import { useState } from "react";
import { useNavigate } from "react-router";
import { PATH } from "../../enums/Routing";
import { useAuth } from "./security/AuthContext";
export default function Login() {
   const navigate = useNavigate();
   const authContext = useAuth();
   const [loginForm, setLoginForm] = useState({
      username: "bozdemir",
      password: "test",
      error: false,
   });

   const handleSubmit = async () => {
      const { username, password } = loginForm;
      if (await authContext.login(username, password)) {
         setLoginForm((prev) => {
            return { ...prev, error: false };
         });
         navigate(`${PATH.WELCOME}/${username}`);
      } else {
         setLoginForm((prev) => {
            return { ...prev, error: true };
         });
      }
   };

   return (
      <div className="Login">
         {loginForm.authenticated && (
            <div className="successMessage">Authenticated Successfully</div>
         )}

         {loginForm.error && (
            <div className="errorMessage">
               Authentication Failed. Please Check Your Credentials!
            </div>
         )}

         <div className="LoginForm">
            <div>
               <label>Username</label>
               <input
                  type="text"
                  name="username"
                  value={loginForm.username}
                  onChange={(e) =>
                     setLoginForm((prev) => {
                        return { ...prev, username: e.target.value };
                     })
                  }
               />
            </div>
            <div>
               <label>Password</label>
               <input
                  type="password"
                  name="password"
                  value={loginForm.password}
                  onChange={(e) =>
                     setLoginForm((prev) => {
                        return { ...prev, password: e.target.value };
                     })
                  }
               />
            </div>
            <div>
               <button type="button" name="login" onClick={handleSubmit}>
                  Login
               </button>
            </div>
         </div>
      </div>
   );
}
