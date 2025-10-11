import { IUpdatectivityCommand } from "Common/Interfaces";
import { IFormState } from "../Interfaces";

export function Update(this: IFormState): IUpdatectivityCommand {
  const { description, location } = this;

  return {
    description,
    location,
    startDate: this.startDateTime ? this.startDateTime.toISOString() : undefined,
    endDate: this.endDateTime ? this.endDateTime.toISOString() : undefined,
  };
}
