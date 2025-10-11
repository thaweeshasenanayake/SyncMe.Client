import { useGetNotificationsQuery } from "Store/Services/Notifications";

export const useNotifications = () => {
  // Get Notifications List

  const { data: notificationsList, isLoading: isLoadingNotificationsList } = useGetNotificationsQuery(
    {
      limit: 200,
      offset: 0,
    },
    {
      // 2 minutes polling interval
      pollingInterval: 120000,
    }
  );

  const { data: notifications } = notificationsList ?? {};

  return {
    notifications,
    isLoadingNotificationsList,
  };
};
