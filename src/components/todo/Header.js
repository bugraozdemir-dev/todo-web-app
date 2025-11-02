import { Link } from "react-router";
import { PATH } from "../../enums/Routing";
import { useAuth } from "./security/AuthContext";

export default function Header() {
   const authContext = useAuth();
   const { isAuthenticated, logout } = authContext;
   return (
      <header className="border-bottom border-light border-5 mb-5 p-2">
         <div className="container">
            <div className="row">
               <nav className="navbar navbar-expand-lg">
                  <div className="navbar-brand ms-2 fs-2 fw-bold text-black">
                     Todos
                  </div>
                  <div className="collapse navbar-collapse">
                     <ul className="navbar-nav">
                        <li className="nav-item fs-5">
                           {isAuthenticated && (
                              <Link
                                 className="nav-link"
                                 to={`${PATH.WELCOME}/bozdemir`}
                              >
                                 Home
                              </Link>
                           )}
                        </li>
                        <li className="nav-item fs-5">
                           {isAuthenticated && (
                              <Link className="nav-link" to={PATH.TODOS}>
                                 Todos
                              </Link>
                           )}
                        </li>
                     </ul>
                  </div>
                  <ul className="navbar-nav">
                     <li className="nav-item fs-5">
                        {!isAuthenticated && (
                           <Link className="nav-link" to={PATH.HOME}>
                              Login
                           </Link>
                        )}
                     </li>
                     <li className="nav-item fs-5">
                        {isAuthenticated && (
                           <Link
                              className="nav-link"
                              to={PATH.LOGOUT}
                              onClick={() => {
                                 logout();
                              }}
                           >
                              Logout
                           </Link>
                        )}
                     </li>
                  </ul>
               </nav>
            </div>
         </div>
      </header>
   );
}
