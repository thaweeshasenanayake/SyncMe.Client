import { IAutocompleteFilterValue } from "./IAutocompleteFilterValue";
import { ICheckboxFilterValue } from "./ICheckboxFilterValue";
import { IDateRangeFilterValue } from "./IDateRangeFilterValue";
import { IFilterOptionType } from "./IFilterOptionType";
import { IFreeTextFilterValue } from "./IFreeTextFilterValue";

export interface IFilterOption<T = unknown> {
  id: number | string;
  label: string;
  tooltip?: string;
  type: IFilterOptionType;
  hasSearch?: boolean;
  checkboxValues?: ICheckboxFilterValue[];
  dateRangeValues?: IDateRangeFilterValue;
  freeTextValues?: IFreeTextFilterValue;
  autoCompleteValues?: IAutocompleteFilterValue<T>;
}
