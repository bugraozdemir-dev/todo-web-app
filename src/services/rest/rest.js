import axios from "axios";
export const REST_END_POINT = "http://localhost:8080";

export const restClient = axios.create({ baseURL: REST_END_POINT });

export const apiRequest = async (requestFn, onFinally) => {
   try {
      const response = await requestFn();
      return response.data;
   } catch (error) {
      if (axios.isAxiosError(error)) {
         console.error("Axios error:", error.response?.data || error.message);
      } else {
         console.error("Unexpected error:", error);
      }
      throw error;
   } finally {
      if (onFinally) onFinally();
   }
};
