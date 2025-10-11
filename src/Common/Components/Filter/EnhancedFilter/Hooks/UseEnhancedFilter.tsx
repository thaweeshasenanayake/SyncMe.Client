import { FILTER_OPTION_TYPE, IFilterOption } from "Common/Interfaces";
import React, { useEffect } from "react";

interface IUseEnhancedFilter {
  currentFilterState: IFilterOption[];
}

export const useEnhancedFilter = (props: IUseEnhancedFilter) => {
  const { currentFilterState } = props;

  // Filter Menu State
  const [filterMenu, setFilterMenu] = React.useState<{
    open: boolean;
    anchorEl: HTMLElement | null;
  }>({
    open: false,
    anchorEl: null,
  });

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    setFilterMenu({
      open: !filterMenu.open,
      anchorEl: e.currentTarget,
    });
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (filterMenu.anchorEl?.contains(event.target as HTMLElement)) {
      return;
    }
    setFilterMenu({
      open: false,
      anchorEl: null,
    });
  };

  // Filter State
  const [tempFilterState, setTempFilterState] = React.useState<IFilterOption[]>(currentFilterState);
  const [selectedFilterOption, setSelectedFilterOption] = React.useState<IFilterOption | null>(null);

  useEffect(() => {
    setTempFilterState(currentFilterState);
    setSelectedFilterOption(currentFilterState[0]);
  }, [currentFilterState, filterMenu.open]);

  // Handle Search
  const [searchText, setSearchText] = React.useState<{ [key: number | string]: string }>({});

  const handleSearchChange = (filterOptionId: number | string, search: string) => {
    setSearchText((prev) => ({
      ...prev,
      [filterOptionId]: search,
    }));
  };

  useEffect(() => {
    if (!filterMenu.open) {
      setSearchText({});
    }
  }, [filterMenu.open]);

  const getFilterValuesBasedOnSearch = (filterOptionId: number | string) => {
    const search = searchText[filterOptionId]?.toLowerCase().trim() || "";

    const filterOption = tempFilterState.find((option) => option.id === filterOptionId);

    if (filterOption && filterOption.type === FILTER_OPTION_TYPE.CHECKBOX && filterOption.checkboxValues) {
      const filteredCheckboxValues = filterOption.checkboxValues.filter((filterValue) =>
        filterValue.label.toLowerCase().includes(search)
      );

      return filteredCheckboxValues;
    }

    // Return all values if no search text or not a checkbox type
    return filterOption?.checkboxValues || [];
  };

  const handleSetSelectedFilterOption = (filterOption: IFilterOption) => {
    setSelectedFilterOption(filterOption);
  };

  // Handle Checkbox
  const handleCheckboxChange = (filterOptionId: number | string, value: number | string) => {
    const updatedFilterState = tempFilterState.map((filterOption) => {
      if (filterOption.id === filterOptionId) {
        return {
          ...filterOption,
          checkboxValues: filterOption.checkboxValues?.map((filterValue) => {
            if (filterValue.value === value) {
              return {
                ...filterValue,
                isChecked: !filterValue.isChecked,
              };
            }
            return filterValue;
          }),
        };
      }
      return filterOption;
    });

    setTempFilterState(updatedFilterState);
  };

  return {
    filterMenu,
    tempFilterState,
    searchText,
    selectedFilterOption,
    handleToggle,
    handleClose,
    handleSearchChange,
    getFilterValuesBasedOnSearch,
    handleCheckboxChange,
    handleSetSelectedFilterOption,
  };
};
