import {
  IAddUserCommand,
  IErrorDetail,
  IErrorResponse,
  IPaginatedList,
  ISearchParam,
  IUpdateUserCommand,
  IUser,
} from "Common/Interfaces";
import { baseApi } from "../BaseAPI";
import { getBaseRequestQuery, transformErrorResponse } from "../Functions";
import { SERVICE_TAG_TYPES } from "../Constants";

const controllerUrl = "users";

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query<IPaginatedList<IUser>, ISearchParam>({
      query: ({ ...defaultSearchParam }) => `${controllerUrl}?${getBaseRequestQuery(defaultSearchParam)}`,
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: SERVICE_TAG_TYPES.USERS, id: id } as const)),
              { type: SERVICE_TAG_TYPES.USERS, id: "LIST" },
            ]
          : [],
    }),

    getUserById: builder.query<IUser, number>({
      query: (id) => `${controllerUrl}/${id}`,
      providesTags: (result) => (result ? [{ type: SERVICE_TAG_TYPES.USERS, id: result.id }] : []),
      transformResponse: (response: IUser) => {
        return {
          ...response,
          modules: response.modules?.map((module) => ({
            ...module,
            formattedName: `${module?.code} - ${module?.displayName}`,
          })),
        };
      },
    }),

    addUser: builder.mutation<IUser, IAddUserCommand>({
      query: (body) => ({
        url: `${controllerUrl}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: (_result, error) => (!error ? [{ type: SERVICE_TAG_TYPES.USERS, id: "LIST" }] : []),
      transformErrorResponse: (response: IErrorResponse): IErrorDetail => {
        return transformErrorResponse(response);
      },
    }),

    updateUser: builder.mutation<IUser, [IUpdateUserCommand, number]>({
      query: ([body, id]) => ({
        url: `${controllerUrl}/${id}`,
        method: "PUT",
        body: body,
      }),
      invalidatesTags: (_result, error, [, id]) => (!error ? [{ type: SERVICE_TAG_TYPES.USERS, id: id }] : []),
      transformErrorResponse: (response: IErrorResponse): IErrorDetail => {
        return transformErrorResponse(response);
      },
    }),

    deleteUser: builder.mutation<void, number>({
      query: (id) => ({
        url: `${controllerUrl}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, error, id) => (!error ? [{ type: SERVICE_TAG_TYPES.USERS, id: id }] : []),
      transformErrorResponse: (response: IErrorResponse): IErrorDetail => {
        return transformErrorResponse(response);
      },
    }),
  }),
});

export const { useGetAllUsersQuery, useGetUserByIdQuery, useAddUserMutation, useDeleteUserMutation, useUpdateUserMutation } =
  usersApi;
