import { axiosRequestAdapter } from "@alova/adapter-axios";
import { createAlova } from "alova";
import vueHook from "alova/vue";

const baseURL = import.meta.env.DEV
  ? "/api-v1"
  : "https://www.sofascore.com/api/v1";

const api = createAlova({
  baseURL,
  statesHook: vueHook,
  requestAdapter: axiosRequestAdapter(),
  responded: response => response.data,
});

export default api;
