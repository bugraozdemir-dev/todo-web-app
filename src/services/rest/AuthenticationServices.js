import { apiRequest, restClient } from "./Rest";

export const executeBasicAuth = (token) => {
   return apiRequest(
      () => {
         return restClient.get("/basic-auth", {
            headers: {
               Authorization: token,
            },
         });
      },
      () => {}
   );
};

export const executeJwtAuth = (username, password) => {
   return apiRequest(
      () => {
         return restClient.post("/authenticate", {
            username,
            password,
         });
      },
      () => {}
   );
};
