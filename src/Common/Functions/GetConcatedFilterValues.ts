import { FILTER_OPTION_TYPE, IFilterOption } from "Common/Interfaces";

export const getConcatedFilterValues = (filterState: IFilterOption[], option: string, type: FILTER_OPTION_TYPE): string => {
  const filterOption = filterState.find((filter) => filter.label.toLowerCase() === option.toLowerCase());

  switch (type) {
    case FILTER_OPTION_TYPE.CHECKBOX:
      if (filterOption?.checkboxValues) {
        return filterOption.checkboxValues
          .filter((filterValue) => filterValue.isChecked)
          .map((filterValue) => filterValue.value)
          .join(",");
      }
      break;
    case FILTER_OPTION_TYPE.DATE_RANGE:
      if (filterOption?.dateRangeValues) {
        return [filterOption.dateRangeValues.startDate, filterOption.dateRangeValues.endDate].join(",");
      }
      break;
    case FILTER_OPTION_TYPE.FREE_TEXT:
    case FILTER_OPTION_TYPE.AUTO_COMPLETE:
      if (filterOption?.autoCompleteValues?.value) {
        return filterOption.autoCompleteValues.value?.value?.toString() ?? "";
      }
      break;
    default:
      break;
  }

  return "";
};
