import { IActivity } from "Common/Interfaces";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

// Extend Day.js with UTC plugin
dayjs.extend(utc);

export const getUpcomingActivities = (activities?: IActivity[]) => {
  if (!activities) return [];

  // Get end of today in local time
  const today = dayjs().local().endOf("day");

  return activities.filter((activity) => {
    // Convert UTC startDate to local time and check if it's after today
    return dayjs.utc(activity.startDate).local().isAfter(today);
  });
};
