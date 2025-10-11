import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVICE_TAG_TYPES } from "./Constants";
import { RootState } from "./Store";

const baseUrl = `${import.meta.env.VITE_API_BASE_URL}`;

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: baseUrl,
    prepareHeaders: async (headers, { getState }) => {
      const state = getState() as RootState;
      const token = state.auth.accessToken;

      headers.set("Content-Type", "application/json");
      headers.set("authorization", `Bearer ${token}`);
      headers.set("Strict-Transport-Security", "max-age=3600 ; includeSubDomains");

      headers.set("Accept", "*/*");
      headers.set("Accept-Encoding", "gzip, deflate, br");
      headers.set("Connection", "keep-alive");
      return headers;
    },
  }),
  endpoints: () => ({}),
  tagTypes: Object.values(SERVICE_TAG_TYPES),
  keepUnusedDataFor: 1,
});
