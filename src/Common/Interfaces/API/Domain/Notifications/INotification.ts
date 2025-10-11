import { IBaseEntity } from "../Common";

export interface INotification extends IBaseEntity {
  message?: string;
  url?: string;
  hasRead?: boolean;
  date?: string;
}
