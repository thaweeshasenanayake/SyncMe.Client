import React from "react";
import { FilterButton } from "../FilterButton";
import { useEnhancedFilter } from "./Hooks";
import { FilterPanel } from "../FilterPanel";
import { Box, Button, List, Typography } from "@mui/material";
import { FilterByButton } from "../FilterByButton";
import { FILTER_OPTION_TYPE, IFilterOption } from "Common/Interfaces";
import { FilterCheckboxItem, SearchBox } from "Common/Components";

interface IEnhancedFilter {
  filterState: IFilterOption[];
  handleUpdateFilterState: (filterState: IFilterOption[]) => void;
}
export const EnhancedFilter: React.FC<IEnhancedFilter> = (props) => {
  const { filterState, handleUpdateFilterState } = props;

  const {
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
  } = useEnhancedFilter({
    currentFilterState: filterState,
  });

  const handleApplyFilters = (e: React.MouseEvent<HTMLButtonElement>) => {
    handleUpdateFilterState(tempFilterState);
    handleClose(e);
  };

  return (
    <React.Fragment>
      <FilterButton
        onClick={handleToggle}
        aria-controls={filterMenu.open ? "filter-menu" : undefined}
        aria-expanded={filterMenu.open ? "true" : undefined}
        aria-haspopup="true"
        aria-label="Filter"
      />
      <FilterPanel open={filterMenu.open} anchorEl={filterMenu.anchorEl} onClose={handleClose}>
        <Box
          sx={(theme) => ({
            background: theme.palette.grey[100],
            padding: 2,
            [theme.breakpoints.up("sm")]: {
              width: "200px",
            },
            [theme.breakpoints.down("sm")]: {
              width: "100%",
              height: "200px",
            },
          })}
        >
          <List>
            {tempFilterState.map((filterOption) => (
              <FilterByButton
                key={filterOption.id}
                label={filterOption.label}
                tooltip={filterOption.tooltip}
                hasAppliedValues={
                  (filterOption.checkboxValues?.some((value) => value.isChecked) ||
                    filterOption.autoCompleteValues?.value != null ||
                    (filterOption.dateRangeValues && filterOption.dateRangeValues?.startDate != "") ||
                    (filterOption.dateRangeValues && filterOption.dateRangeValues?.endDate != "")) ??
                  false
                }
                selected={selectedFilterOption?.id === filterOption.id}
                onClick={() => handleSetSelectedFilterOption(filterOption)}
              />
            ))}
          </List>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1, p: 2, overflow: "hidden" }}>
            {selectedFilterOption?.hasSearch && (
              <SearchBox
                disableDebouncedSearch
                hasBorder
                value={searchText[selectedFilterOption.id] ?? ""}
                handleSearch={(search) => handleSearchChange(selectedFilterOption.id, search)}
                handleClear={() => handleSearchChange(selectedFilterOption.id, "")}
              />
            )}

            <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1, pt: 2, overflow: "auto" }}>
              {getFilterValuesBasedOnSearch(selectedFilterOption?.id ?? 0)?.length === 0 &&
                selectedFilterOption?.type === FILTER_OPTION_TYPE.CHECKBOX && (
                  <Box
                    sx={{
                      display: "flex",
                      flexGrow: 1,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Typography color="textSecondary">No Options</Typography>
                  </Box>
                )}

              {selectedFilterOption?.type === FILTER_OPTION_TYPE.CHECKBOX && (
                <List component="div">
                  {getFilterValuesBasedOnSearch(selectedFilterOption.id).map((filterValue) => (
                    <FilterCheckboxItem
                      key={filterValue.value}
                      label={filterValue.label}
                      checked={filterValue.isChecked ?? false}
                      disabled={filterValue.handleDisability?.(tempFilterState) ?? filterValue.isDisabled}
                      onChange={() => handleCheckboxChange(selectedFilterOption.id, filterValue.value)}
                    />
                  ))}
                </List>
              )}
            </Box>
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
            <Button id="filter-panel-clear-button" color="secondary" variant="text" onClick={handleClose}>
              Cancel
            </Button>
            <Button id="filter-panel-apply-button" onClick={handleApplyFilters}>
              Apply
            </Button>
          </Box>
        </Box>
      </FilterPanel>
    </React.Fragment>
  );
};
