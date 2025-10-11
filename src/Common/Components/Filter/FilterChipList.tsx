import { Box, Button, Chip, lighten, List, Stack, styled, Tooltip, Typography } from "@mui/material";
import { FILTER_OPTION_TYPE, IFilterOption } from "Common/Interfaces";
import React, { useEffect } from "react";
import { PopperWrapper } from "../Wrappers";
import { SearchBox } from "../SearchBox";
import { FilterCheckboxItem } from "./FilterCheckboxItem";

interface IFilterChipListProps {
  filterState: IFilterOption[];
  handleFilterState: (filterState: IFilterOption[]) => void;
}

const FilterChip = styled(Chip)(({ theme }) => ({
  background: theme.palette.common.white,
  border: `1px solid ${theme.palette.grey[300]}`,

  "&:hover": {
    border: `1px solid ${theme.palette.grey[400]}`,
    background: theme.palette.grey[200],
  },
  ".MuiChip-deleteIcon": {
    color: lighten(theme.palette.secondary.light, 0.5),
    "&:hover": {
      color: theme.palette.secondary.light,
    },
  },
}));

export const FilterChipList = (props: IFilterChipListProps) => {
  const { filterState, handleFilterState } = props;

  const [filterMenu, setFilterMenu] = React.useState<{
    open: boolean;
    anchorEl: null | HTMLElement;
    filterOption: IFilterOption | null;
  }>({
    open: false,
    anchorEl: null,
    filterOption: null,
  });

  const handleClickOnChip = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, filterOption: IFilterOption) => {
    setFilterMenu({
      open: true,
      anchorEl: e.currentTarget,
      filterOption,
    });
  };

  const handleCloseMenu = (event: Event | React.SyntheticEvent) => {
    if (filterMenu.anchorEl?.contains(event.target as HTMLElement)) {
      return;
    }
    setFilterMenu((prev) => ({
      ...prev,
      anchorEl: null,
      filterOption: null,
      open: false,
    }));
  };

  // #region Checkbox handling
  const [searchText, setSearchText] = React.useState<{ [key: number | string]: string }>({});

  useEffect(() => {
    setSearchText({});
  }, [filterMenu.open]);

  const handleSearchChange = (filterOptionId: number | string, search: string) => {
    setSearchText((prev) => ({
      ...prev,
      [filterOptionId]: search,
    }));
  };

  const handleCheckboxChange = (value: number | string) => {
    setFilterMenu((prev) => ({
      ...prev,
      filterOption: {
        ...prev.filterOption!,
        checkboxValues: prev.filterOption?.checkboxValues?.map((filterValue) => {
          if (filterValue.value === value) {
            return {
              ...filterValue,
              isChecked: !filterValue.isChecked,
            };
          }
          return filterValue;
        }),
      },
    }));
  };

  const getFilterValuesBasedOnSearch = (filterOptionId: number | string) => {
    const search = searchText[filterOptionId]?.toLowerCase() || "";

    const filterOption = filterMenu.filterOption;

    if (filterOption && filterOption.type === FILTER_OPTION_TYPE.CHECKBOX && filterOption.checkboxValues) {
      const filteredCheckboxValues = filterOption.checkboxValues.filter((filterValue) =>
        filterValue.label.toLowerCase().includes(search)
      );

      return filteredCheckboxValues;
    }

    return filterOption?.checkboxValues || [];
  };
  // #end region

  const handleApplyFilters = (e: React.MouseEvent<HTMLButtonElement>, filterOptionId?: number | string) => {
    if (!filterOptionId) return;
    handleCloseMenu(e);
    handleFilterState(
      filterState.map((filterOption) => {
        if (filterOption.id === filterOptionId) {
          return filterMenu.filterOption!;
        }
        return filterOption;
      })
    );
  };

  const handleRemoveFilter = (_e: React.MouseEvent<HTMLButtonElement>, filterOptionId?: number | string) => {
    if (!filterOptionId) return;
    setFilterMenu((prev) => ({
      ...prev,
      anchorEl: null,
      filterOption: null,
      open: false,
    }));
    const updatedFilterState = filterState.map((filterOption) => {
      if (filterOption.id === filterOptionId) {
        switch (filterOption.type) {
          case FILTER_OPTION_TYPE.CHECKBOX:
            return {
              ...filterOption,
              checkboxValues: filterOption.checkboxValues?.map((filterValue) => ({
                ...filterValue,
                isChecked: false,
              })),
            };

          case FILTER_OPTION_TYPE.DATE_RANGE:
            return {
              ...filterOption,
              dateRangeValues: {
                startDate: "",
                endDate: "",
              },
            };
          case FILTER_OPTION_TYPE.FREE_TEXT:
            return {
              ...filterOption,
              freeTextValues: {
                value: "",
              },
            };
          case FILTER_OPTION_TYPE.AUTO_COMPLETE:
            return {
              ...filterOption,
              autoCompleteValues: {
                ...filterOption.autoCompleteValues,
                value: null,
              },
            };
        }
      }
      return filterOption;
    });

    handleFilterState(updatedFilterState as IFilterOption[]);
  };

  return (
    <React.Fragment>
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: 1,
          overflowX: "auto",
          paddingBottom: 1,
        }}
      >
        {filterState
          .filter(
            (filterOption) =>
              filterOption.checkboxValues?.some((value) => value.isChecked) ||
              filterOption.autoCompleteValues?.value ||
              filterOption.dateRangeValues?.startDate ||
              filterOption.dateRangeValues?.endDate
          )
          .map((filterOption) => {
            const filterValues = filterOption.checkboxValues
              ? filterOption.checkboxValues
                  ?.filter((value) => value.isChecked)
                  .map((value) => value.label)
                  .join(", ")
              : "";
            return (
              <Tooltip key={filterOption.id} title={"Click to expand and manage applied filters"}>
                <FilterChip
                  key={filterOption.id}
                  size="small"
                  label={
                    <Stack direction={"row"} alignItems={"center"} gap={0.5}>
                      <Typography variant="body2" fontWeight={"fontWeightSemiBold"} fontSize={"small"} component={"b"}>
                        {filterOption.label}
                      </Typography>
                      <span>:</span>
                      <Typography variant="body2" color="grey.500" component={"span"}>
                        {filterValues}
                      </Typography>
                    </Stack>
                  }
                  sx={(theme) => ({
                    maxWidth: theme.spacing(40),
                  })}
                  clickable
                  onClick={(e) => handleClickOnChip(e, filterOption)}
                  onDelete={(e) => handleRemoveFilter(e, filterOption.id)}
                />
              </Tooltip>
            );
          })}
      </Stack>

      {filterMenu.filterOption && (
        <PopperWrapper
          open={filterMenu.open}
          anchorEl={filterMenu.anchorEl}
          onClose={handleCloseMenu}
          paperProps={{
            sx: {
              padding: 0,
              minWidth: 350,
            },
          }}
        >
          <Stack>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: 2,
              }}
            >
              <Stack spacing={2}>
                {filterMenu.filterOption.hasSearch && (
                  <SearchBox
                    disableDebouncedSearch
                    hasBorder
                    value={searchText[filterMenu.filterOption.id] ?? ""}
                    handleSearch={(search) => handleSearchChange(filterMenu.filterOption?.id ?? 0, search)}
                    handleClear={() => handleSearchChange(filterMenu.filterOption?.id ?? 0, "")}
                  />
                )}

                {getFilterValuesBasedOnSearch(filterMenu.filterOption.id)?.length === 0 &&
                  filterMenu.filterOption?.type === FILTER_OPTION_TYPE.CHECKBOX && (
                    <Typography variant="body2" color="textSecondary">
                      No Options
                    </Typography>
                  )}

                {filterMenu.filterOption?.type === FILTER_OPTION_TYPE.CHECKBOX && (
                  <List
                    component="div"
                    sx={{
                      maxHeight: 250,
                      overflow: "auto",
                    }}
                  >
                    {getFilterValuesBasedOnSearch(filterMenu.filterOption.id)?.map((filterValue) => (
                      <FilterCheckboxItem
                        key={filterValue.value}
                        label={filterValue.label}
                        checked={filterValue.isChecked ?? false}
                        onChange={() => handleCheckboxChange(filterValue.value)}
                      />
                    ))}
                  </List>
                )}
              </Stack>
            </Box>
            <Box
              sx={(theme) => ({
                padding: 2,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "flex-end",
                borderTop: `1px solid ${theme.palette.divider}`,
                gap: 1,
              })}
            >
              <Button id="filter-panel-clear-button" color="secondary" variant="text" onClick={handleCloseMenu}>
                Cancel
              </Button>

              <Button id="filter-panel-apply-button" onClick={(e) => handleApplyFilters(e, filterMenu.filterOption?.id)}>
                Apply
              </Button>
            </Box>
          </Stack>
        </PopperWrapper>
      )}
    </React.Fragment>
  );
};
