import { IUpdateUserCommand } from "Common/Interfaces";
import { IFormState } from "../Interfaces";

export function Update(this: IFormState): IUpdateUserCommand {
  return {
    firstName: this.firstName,
    lastName: this.lastName,
    roleId: this.role?.id ?? 0,
    moduleIds: this.role?.id === 2 ? this.modules.map((module) => module.id) ?? [] : null,
  };
}
