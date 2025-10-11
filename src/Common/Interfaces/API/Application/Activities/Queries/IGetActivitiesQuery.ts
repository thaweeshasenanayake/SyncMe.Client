import { ISearchParam } from "../../Models";

export interface IGetActivitiesQuery extends ISearchParam {
  modules?: string;
  activityTypes?: string;
}
