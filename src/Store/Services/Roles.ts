import { IRole } from "Common/Interfaces";
import { baseApi } from "../BaseAPI";

const controllerUrl = "roles";

export const rolesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllRoles: builder.query<Array<IRole>, void>({
      query: () => `${controllerUrl}`,
    }),
  }),
});

export const { useGetAllRolesQuery } = rolesApi;
