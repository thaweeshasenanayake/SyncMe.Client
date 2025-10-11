import { IModule } from "Common/Interfaces";
import { baseApi } from "../BaseAPI";

const controllerUrl = "modules";

export const modulesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllModules: builder.query<Array<IModule>, void>({
      query: () => `${controllerUrl}`,
      transformResponse: (response: Array<IModule>) =>
        response.map((module) => ({ ...module, formattedName: `${module.code} - ${module.displayName}` })),
    }),

    getModuleById: builder.query<IModule, number>({
      query: (id) => `${controllerUrl}/${id}`,
      transformResponse: (response: IModule) => ({
        ...response,
        formattedName: `${response.code} - ${response.displayName}`,
      }),
    }),
  }),
});

export const { useGetAllModulesQuery, useGetModuleByIdQuery } = modulesApi;
