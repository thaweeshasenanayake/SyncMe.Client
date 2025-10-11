import { FilterListOutlined } from "@mui/icons-material";
import { Button, ButtonProps } from "@mui/material";

export const FilterButton = (props: ButtonProps) => {
  return (
    <Button
      id="filter-button"
      variant={"outlined"}
      startIcon={<FilterListOutlined />}
      aria-label="apply-filter"
      sx={(theme) => ({
        px: 3,
        background: theme.palette.common.white,
        border: "none",
        "&:hover": {
          background: theme.palette.grey[200],
        },
      })}
      {...props}
    >
      Filter
    </Button>
  );
};
