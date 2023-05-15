import axios from "axios";

axios.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

axios.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const statusCode = error.response && error.response.status;
    switch (Number(statusCode)) {
      case 401:
        break;
      default:
        break;
    }
    return Promise.reject(error);
  }
);
