import { DRAWER_TYPES } from "Common/Constants";
import { IFormState } from "../Interfaces";
import { IActivity } from "Common/Interfaces";
import dayjs from "dayjs";

export const getInitialValues = (type: DRAWER_TYPES | null, selectedActivity: IActivity | null): IFormState => {
  if (type === DRAWER_TYPES.EDIT && selectedActivity) {
    return {
      module: selectedActivity.module ?? null,
      activityType: selectedActivity.activityType ?? null,
      description: selectedActivity.description ?? "",
      location: selectedActivity.location ?? "",
      startDateTime: selectedActivity.startDate ? dayjs(selectedActivity.startDate) : null,
      endDateTime: selectedActivity.endDate ? dayjs(selectedActivity.endDate) : null,
    };
  }

  return {
    module: null,
    activityType: null,
    description: "",
    location: "",
    startDateTime: null,
    endDateTime: null,
  };
};
