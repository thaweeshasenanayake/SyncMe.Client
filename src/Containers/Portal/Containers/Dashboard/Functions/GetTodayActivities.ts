import { IActivity } from "Common/Interfaces";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

export const getTodayActivities = (activities?: IActivity[]) => {
  if (!activities) return [];

  const today = dayjs().local().startOf("day");

  return activities.filter((activity) => {
    return dayjs.utc(activity.startDate).local().isSame(today, "day");
  });
};
