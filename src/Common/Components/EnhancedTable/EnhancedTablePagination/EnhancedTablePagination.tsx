import React from "react";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBackIosNew from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIos from "@mui/icons-material/ArrowForwardIos";
import { ITablePagination } from "Common/Interfaces";
import { IconButton } from "@mui/material";

interface ITablePaginationProps extends ITablePagination {
  isLoading: boolean;
}

export const EnhancedTablePagination: React.FC<ITablePaginationProps> = React.memo((props) => {
  const { isLoading, totalCount, currentPage, rowsPerPage, handlePageChange } = props;

  const totalPages = Math.ceil(totalCount / rowsPerPage);
  const from = (currentPage - 1) * rowsPerPage + 1;
  const to = Math.min(currentPage * rowsPerPage, totalCount);

  return (
    <Stack
      p={1}
      direction="row"
      alignItems="center"
      justifyContent={{
        xs: "center",
        sm: "flex-end",
      }}
      spacing={1}
      sx={{
        "@media print": {
          display: "none",
        },
      }}
    >
      <Typography>
        You are viewing {from} - {to} of {totalCount}
      </Typography>
      <Stack direction="row" alignItems="center" spacing={1}>
        <IconButton
          id="prev-button"
          size="small"
          disabled={currentPage === 1 || isLoading}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          <ArrowBackIosNew
            sx={{
              fontSize: "1.42857rem",
            }}
          />
        </IconButton>

        <Select
          id="page-select"
          size="small"
          onChange={(e: SelectChangeEvent<typeof currentPage>) => {
            handlePageChange(Number(e.target.value));
          }}
          value={totalPages === 0 ? "" : currentPage}
          MenuProps={{
            PaperProps: {
              variant: "poppup",
              sx: { maxHeight: 200 },
            },
          }}
          inputProps={{ "aria-label": "Without label" }}
          disabled={isLoading}
        >
          {Array.from({ length: totalPages }, (_, index: number) => (
            <MenuItem key={index + 1} value={index + 1}>
              {index + 1}
            </MenuItem>
          ))}
        </Select>

        <IconButton
          id="next-button"
          size="small"
          disabled={currentPage === totalPages || isLoading}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          <ArrowForwardIos
            sx={{
              fontSize: "1.42857rem",
            }}
          />
        </IconButton>
      </Stack>
    </Stack>
  );
});
