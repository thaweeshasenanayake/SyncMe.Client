import {
  IActivity,
  IActivityType,
  IAddActivityCommand,
  IAuthCodeResponse,
  IErrorDetail,
  IErrorResponse,
  IGetActivitiesQuery,
  IPaginatedList,
  IUpdatectivityCommand,
} from "Common/Interfaces";
import { baseApi } from "../BaseAPI";
import { getBaseRequestQuery, transformErrorResponse } from "../Functions";
import { SERVICE_TAG_TYPES } from "../Constants";

const controllerUrl = "activities";

export const activitiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getActivities: builder.query<IPaginatedList<IActivity>, IGetActivitiesQuery>({
      query: ({ modules, activityTypes, ...defaultSearchParam }) =>
        `${controllerUrl}?${getBaseRequestQuery(defaultSearchParam)}&activityTypes=${activityTypes ?? ""}&modules=${
          modules ?? ""
        }`,
      transformResponse: (response: IPaginatedList<IActivity>) => {
        return {
          ...response,
          data: response.data.map((activity) => ({
            ...activity,
            module: {
              ...activity.module,
              id: activity.module?.id ?? 0,
              formattedName: `${activity.module?.code} - ${activity.module?.displayName}`,
            },
          })),
        };
      },

      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: SERVICE_TAG_TYPES.ACTIVITIES, id: id } as const)),
              { type: SERVICE_TAG_TYPES.ACTIVITIES, id: "LIST" },
            ]
          : [],
    }),

    addActivity: builder.mutation<IActivity, IAddActivityCommand>({
      query: (body) => ({
        url: `${controllerUrl}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: (_result, error) => (!error ? [{ type: SERVICE_TAG_TYPES.ACTIVITIES, id: "LIST" }] : []),
      transformErrorResponse: (response: IErrorResponse): IErrorDetail => {
        return transformErrorResponse(response);
      },
    }),

    updateActivity: builder.mutation<IActivity, [IUpdatectivityCommand, number]>({
      query: ([body, id]) => ({
        url: `${controllerUrl}/${id}`,
        method: "PUT",
        body: body,
      }),
      invalidatesTags: (_result, error, [, id]) => (!error ? [{ type: SERVICE_TAG_TYPES.ACTIVITIES, id: id }] : []),
      transformErrorResponse: (response: IErrorResponse): IErrorDetail => {
        return transformErrorResponse(response);
      },
    }),

    deleteActivity: builder.mutation<void, number>({
      query: (id) => ({
        url: `${controllerUrl}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, error, id) => (!error ? [{ type: SERVICE_TAG_TYPES.ACTIVITIES, id: id }] : []),
      transformErrorResponse: (response: IErrorResponse): IErrorDetail => {
        return transformErrorResponse(response);
      },
    }),

    googleAuthorize: builder.mutation<void, IAuthCodeResponse>({
      query: (body) => ({
        url: `${controllerUrl}/authorize`,
        method: "POST",
        body: body,
      }),
      transformErrorResponse: (response: IErrorResponse): IErrorDetail => {
        return transformErrorResponse(response);
      },
    }),

    getActivityTypes: builder.query<Array<IActivityType>, void>({
      query: () => `${controllerUrl}/types`,
    }),
  }),
});

export const {
  useAddActivityMutation,
  useUpdateActivityMutation,
  useDeleteActivityMutation,
  useGoogleAuthorizeMutation,
  useGetActivityTypesQuery,
  useGetActivitiesQuery,
} = activitiesApi;
