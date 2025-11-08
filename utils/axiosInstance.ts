// import axios from "axios";
// import { APP_ROUTE_LOGIN } from "../components/datas/routes";
// import { getAccessToken } from "./token";

// const BASE_API_URL = process.env.REACT_APP_API_URL;

// export const AXIOS_INSTANCE = axios.create({
//   baseURL: `${BASE_API_URL}`,
//   headers: {
//     "Content-Type": "application/json",
//     "ngrok-skip-browser-warning": "69420",
//   },
// });

// AXIOS_INSTANCE.interceptors.request.use(
//   (config) => {
//     const accessToken = getAccessToken();
//     if (accessToken) {
//       config.headers.Authorization = `Bearer ${accessToken}`;
//     }

//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// AXIOS_INSTANCE.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     const accessToken = getAccessToken();
//     console.log(error);
//     // toast.error(errorHelper(error));
//     if (!accessToken) {
//       if (window.location.pathname !== APP_ROUTE_LOGIN) {
//         window.location.href = APP_ROUTE_LOGIN;
//       }
//     }
//     return Promise.reject(error);
//   }
// );
export {};
