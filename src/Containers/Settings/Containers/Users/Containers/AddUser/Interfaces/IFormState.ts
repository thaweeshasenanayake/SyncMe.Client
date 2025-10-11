import { IModule, IRole } from "Common/Interfaces";

export interface IFormState {
  email: string;
  firstName: string;
  lastName: string;
  role: IRole | null;
  modules: IModule[];
}
