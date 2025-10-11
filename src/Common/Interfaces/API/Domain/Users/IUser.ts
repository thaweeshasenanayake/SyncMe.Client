import { IModule } from "Common/Interfaces";
import { IBaseAuditableEntity } from "../Common";
import { IRole } from "./IRole";

export interface IUser extends IBaseAuditableEntity {
  userId?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: IRole;
  permissions?: string[];
  modules?: IModule[];
  hasGoogleAuthorized?: boolean;
}
