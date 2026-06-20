import axios from "axios";
import { environmentalVariable } from "../../common/environment-variable";

export const apiClient = axios.create({
  baseURL: environmentalVariable.BASE_URL,
});

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.code === "ERR_NETWORK") {
      window?.location?.reload();
    } else {
      return Promise.reject(error);
    }
  }
);
