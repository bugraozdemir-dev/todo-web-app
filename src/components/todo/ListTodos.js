import { useEffect, useState } from "react";
import {
   deleteTodoById,
   getTodosByUsername,
} from "../../services/rest/TodoServices";
import { AiFillDelete } from "react-icons/ai";
import { MdModeEditOutline } from "react-icons/md";
import { useAuth } from "./security/AuthContext";
import { useNavigate } from "react-router";
import { PATH } from "../../enums/Routing";

export default function ListTodos() {
   const [todos, setTodos] = useState([]);
   const [loading, setLoading] = useState(true);
   const { username } = useAuth();
   const navigate = useNavigate();

   useEffect(() => {
      getTodosByUsername(username)
         .then((response) => {
            console.log(response);
            setTodos(response.data);
         })
         .catch((e) => {
            console.error(e);
         })
         .finally(() => {
            setLoading(false);
         });
   }, []);

   const todoDeleteClicked = (id) => {
      deleteTodoById(username, id).then((response) => {
         setTodos((prev) => prev.filter((el) => el.id !== id));
      });
   };
   const editTodo = (id) => {
      navigate(`${PATH.TODO}/${id}`);
   };

   const addNewTodo = () => {
      navigate(`${PATH.TODO}/0`);
   };

   return (
      <div className="container">
         <h1>Things That You Want To Do!</h1>
         <div>
            <table className="table">
               <thead>
                  <tr>
                     <th>Description</th>
                     <th>Is Done</th>
                     <th>Target Date</th>
                     <th></th>
                     <th></th>
                  </tr>
               </thead>
               <tbody>
                  {loading ? (
                     <tr>
                        <td colSpan="4" className="text-center p-4">
                           <div
                              className="spinner-border animate-spin inline-block w-8 h-8 border-4 rounded-full text-blue-500"
                              role="status"
                           >
                              <span className="visually-hidden">
                                 Loading...
                              </span>
                           </div>
                        </td>
                     </tr>
                  ) : (
                     todos.map((todo) => (
                        <tr key={todo.id}>
                           <td>{todo.description}</td>
                           <td>{todo.done.toString()}</td>
                           <td>{todo.targetDate}</td>
                           <td>
                              <AiFillDelete
                                 onClick={() => todoDeleteClicked(todo.id)}
                                 className="icon delete-icon"
                              />
                           </td>
                           <td>
                              <MdModeEditOutline
                                 onClick={() => editTodo(todo.id)}
                                 className="icon edit-icon"
                              />
                           </td>
                        </tr>
                     ))
                  )}
               </tbody>
            </table>
         </div>
         <div className="btn btn-success m-3" onClick={addNewTodo}>
            Add New Todo
         </div>
      </div>
   );
}
