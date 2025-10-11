import { IUser } from "Common/Interfaces";
import { baseApi } from "../BaseAPI";

const controllerUrl = "authorization";

export const authorizationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAuthorizations: builder.query<IUser, void>({
      query: () => `${controllerUrl}`,
    }),
  }),
});

export const { useGetAuthorizationsQuery } = authorizationApi;
