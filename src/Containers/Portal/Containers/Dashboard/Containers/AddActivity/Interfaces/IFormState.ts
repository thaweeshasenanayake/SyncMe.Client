import { IActivityType, IModule } from "Common/Interfaces";
import dayjs from "dayjs";

export interface IFormState {
  module: IModule | null;
  activityType: IActivityType | null;
  description: string;
  location: string;
  startDateTime: dayjs.Dayjs | null;
  endDateTime: dayjs.Dayjs | null;
}
