import "./TodoApp.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { PATH } from "../../enums/Routing";
import Login from "./Login";
import Welcome from "./Welcome";

import ListTodos from "./ListTodos";
import LogOut from "./LogOut";
import NotFoundPath from "./NotFoundPath";
import Footer from "./Footer";
import Header from "./Header";
import AuthProvider, { useAuth } from "./security/AuthContext";
import TodoDetail from "./TodoDetails";

const AutheticatatedRoute = ({ children }) => {
   const authContext = useAuth();
   if (authContext.isAuthenticated) {
      return children;
   }
   return <Navigate to={PATH.HOME} />;
};

export default function TodoApp() {
   return (
      <div className="d-flex flex-column flex-fill">
         <AuthProvider>
            <BrowserRouter>
               <Header />
               <div className="d-flex flex-column flex-fill">
                  <div className="container text-center">
                     <Routes>
                        <Route path={PATH.HOME} element={<Login />} />
                        <Route
                           path={`${PATH.WELCOME}/:username`}
                           element={
                              <AutheticatatedRoute>
                                 <Welcome />
                              </AutheticatatedRoute>
                           }
                        />
                        <Route
                           path={PATH.TODOS}
                           element={
                              <AutheticatatedRoute>
                                 <ListTodos />
                              </AutheticatatedRoute>
                           }
                        />
                        <Route
                           path={`${PATH.TODO}/:todoId`}
                           element={
                              <AutheticatatedRoute>
                                 <TodoDetail />
                              </AutheticatatedRoute>
                           }
                        />
                        <Route
                           path={PATH.LOGOUT}
                           element={
                              <AutheticatatedRoute>
                                 <LogOut />
                              </AutheticatatedRoute>
                           }
                        />
                        <Route path="*" element={<NotFoundPath />} />
                     </Routes>
                  </div>
               </div>

               <Footer />
            </BrowserRouter>
         </AuthProvider>
      </div>
   );
}
