

import { createHttpClient } from "../services/createHttpClient";
import { httpClientBaseConfig } from "./httpClientBaseConfig";

export const httpClient = createHttpClient({
  baseURL: "http://localhost:8080/api/",
  ...httpClientBaseConfig
});
