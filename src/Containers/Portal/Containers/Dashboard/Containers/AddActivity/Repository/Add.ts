import { IAddActivityCommand } from "Common/Interfaces";
import { IFormState } from "../Interfaces";

export function Add(this: IFormState): IAddActivityCommand {
  console.log("AddActivityCommand", this.endDateTime?.format());
  return {
    moduleId: this.module?.id,
    activityType: this.activityType?.code,
    description: this.description,
    location: this.location,
    startDate: this.startDateTime ? this.startDateTime.format("YYYY-MM-DDTHH:mm:ss") : undefined,
    endDate: this.endDateTime ? this.endDateTime.format("YYYY-MM-DDTHH:mm:ss") : undefined,
  };
}
