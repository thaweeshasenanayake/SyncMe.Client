import { IBaseEntity } from "./IBaseEntity";

export interface IBaseAuditableEntity extends IBaseEntity {
  createdDate?: string;
  createdBy?: string;
  modifiedDate?: string;
  modifiedBy?: string;
}
