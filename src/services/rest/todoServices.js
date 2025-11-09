import { apiRequest, restClient } from "./Rest";

export const getHelloWorld = () => {
   return apiRequest(
      () => {
         return restClient.get("/hello-world");
      },
      () => {}
   );
};

export const getTodosByUsername = (username) => {
   return apiRequest(
      () => {
         return restClient.get(`users/${username}/todos`);
      },
      () => {}
   );
};

export const getTodoById = (username, id) => {
   return apiRequest(
      () => {
         return restClient.get(`users/${username}/todos/${id}`);
      },
      () => {}
   );
};

export const deleteTodoById = (username, id) => {
   return apiRequest(
      () => {
         return restClient.delete(`users/${username}/todos/${id}`);
      },
      () => {}
   );
};

export const updateTodo = (username, id, todo) => {
   return apiRequest(
      () => {
         return restClient.put(`users/${username}/todos/${id}`, todo);
      },
      () => {}
   );
};

export const addNewTodo = (username, todo) => {
   return apiRequest(
      () => {
         return restClient.post(`users/${username}/todos`, todo);
      },
      () => {}
   );
};
