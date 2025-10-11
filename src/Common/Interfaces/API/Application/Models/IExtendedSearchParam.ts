import { ISearchParam } from "./ISearchParam";

export interface IExtendedSearchParam extends ISearchParam {
  entityTypeId?: number;
  entityId?: number;
  isAssigned?: number;
}
