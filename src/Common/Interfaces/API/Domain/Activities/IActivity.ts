import { IBaseAuditableEntity } from "../Common";

export interface IDepartment {
  code?: string;
  displayName?: string;
}

export interface IModule extends IBaseAuditableEntity {
  code?: string;
  displayName?: string;
  formattedName?: string;
  department?: IDepartment;
}

export interface IActivityType {
  code?: string;
  title?: string;
}

export interface IActivity extends IBaseAuditableEntity {
  module?: IModule;
  activityType?: IActivityType;
  description?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
}
