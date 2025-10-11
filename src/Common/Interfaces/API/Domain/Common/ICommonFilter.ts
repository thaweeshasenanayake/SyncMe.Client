import { ICommonFilterValue } from "./ICommonFilterValue";

export interface ICommonFilter {
  id: number;
  label: string;
  queryParameter?: string;
  filterValues: ICommonFilterValue[];
}
