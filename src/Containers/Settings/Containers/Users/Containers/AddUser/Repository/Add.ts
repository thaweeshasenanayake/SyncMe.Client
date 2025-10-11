import { IAddUserCommand } from "Common/Interfaces";
import { IFormState } from "../Interfaces/IFormState";

export function Add(this: IFormState): IAddUserCommand {
  return {
    email: this.email,
    firstName: this.firstName,
    lastName: this.lastName,
    roleId: this.role?.id ?? 0,
    moduleIds: this.role?.id === 2 ? this.modules.map((module) => module.id) ?? [] : null,
  };
}
