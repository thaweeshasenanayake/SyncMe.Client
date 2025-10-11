import { INotification, IGetNotificationsQuery, IPaginatedList } from "Common/Interfaces";
import { baseApi } from "../BaseAPI";
import { SERVICE_TAG_TYPES } from "Store/Constants";

const controllerUrl = "notifications";

export const notificationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<IPaginatedList<INotification>, IGetNotificationsQuery>({
      query: (query) => ({
        url: `${controllerUrl}`,
        method: "GET",
        params: query,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: SERVICE_TAG_TYPES.NOTIFICATIONS, id: id } as const)),
              { type: SERVICE_TAG_TYPES.NOTIFICATIONS, id: "LIST" },
            ]
          : [],
    }),
  }),
});

export const { useGetNotificationsQuery } = notificationsApi;
