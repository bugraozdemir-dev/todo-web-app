import { useNavigate, useParams } from "react-router";
import {
   addNewTodo,
   getTodoById,
   updateTodo,
} from "../../services/rest/TodoServices";
import { useEffect, useState } from "react";
import { useAuth } from "./security/AuthContext";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { PATH } from "../../enums/Routing";

const TodoDetail = () => {
   const navigate = useNavigate();
   const { todoId } = useParams();
   const { username } = useAuth();

   const [todoDetail, setTodoDetail] = useState({
      id: 0,
      username: "",
      description: "",
      targetDate: "",
      done: false,
   });

   useEffect(() => {
      if (todoId != 0) {
         getTodo();
      }
   }, [todoId]);

   const getTodo = () => {
      getTodoById(username, todoId)
         .then((res) => {
            console.log(res);

            setTodoDetail({ ...res.data });
         })
         .catch((reason) => {
            console.log(reason);
         });
   };

   const onFormSubmit = (values) => {
      console.log(values);
      const saveObj = { ...todoDetail, ...values };
      setTodoDetail(saveObj);
      console.log(saveObj);
      if (todoId == 0) {
         addNewTodo(username, saveObj)
            .then((res) => {
               navigate(PATH.TODOS);
            })
            .catch((reason) => {
               console.log(reason);
            });
      } else {
         updateTodo(username, todoId, saveObj)
            .then((res) => {
               navigate(PATH.TODOS);
            })
            .catch((reason) => {
               console.log(reason);
            });
      }
   };

   const validateForm = (values) => {
      const errors = {};

      if (!values.description || values.description.length < 5) {
         errors.description = "Description has to be at least 5 character!";
      }

      const targetDateObj = new Date(values.targetDate);
      const now = new Date();

      if (targetDateObj.getTime() < now.getTime()) {
         errors.targetDate = "Target Date has to be further than today!";
      }

      return errors;
   };

   return (
      <div className="container">
         <h1>Enter Todo Details</h1>
         <div>
            <Formik
               initialValues={{
                  targetDate: todoDetail.targetDate,
                  description: todoDetail.description,
               }}
               enableReinitialize={true}
               onSubmit={onFormSubmit}
               validate={validateForm}
            >
               {(props) => {
                  return (
                     <Form>
                        <ErrorMessage
                           name="description"
                           component={"div"}
                           className="alert alert-warning"
                        />
                        <ErrorMessage
                           name="targetDate"
                           component={"div"}
                           className="alert alert-warning"
                        />
                        <fieldset className="form-group">
                           <label>Description</label>
                           <Field
                              type="text"
                              className="form-control"
                              name="description"
                              id="description"
                           />
                        </fieldset>
                        <fieldset className="form-group">
                           <label>Date</label>
                           <Field
                              type="date"
                              className="form-control"
                              name="targetDate"
                           />
                        </fieldset>
                        <div>
                           <button
                              type="submit"
                              className="btn btn-success m-5"
                           >
                              Save
                           </button>
                        </div>
                     </Form>
                  );
               }}
            </Formik>
         </div>
      </div>
   );
};

export default TodoDetail;
