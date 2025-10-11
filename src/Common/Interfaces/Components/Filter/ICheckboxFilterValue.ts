import { IFilterOption } from "./IFilterOption";

export interface ICheckboxFilterValue {
  label: string;
  value: string | number;
  isChecked: boolean;
  isDisabled?: boolean;
  handleDisability?: (filterState: IFilterOption[]) => boolean;
}
