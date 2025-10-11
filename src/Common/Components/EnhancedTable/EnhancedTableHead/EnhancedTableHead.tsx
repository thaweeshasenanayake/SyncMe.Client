import { visuallyHidden } from "@mui/utils";
import { useTheme } from "@mui/material/styles";
import { Box, TableCell, TableHead, TableRow, TableSortLabel } from "@mui/material";
import { IColumn, ITableSort } from "Common/Interfaces";
import { ORDER } from "Common/Constants";

interface IEnhancedTableHeadProps<T> {
  columns: Array<IColumn<T>>;
  sort?: ITableSort<T>;
}

export const EnhancedTableHead = <T,>(props: IEnhancedTableHeadProps<T>) => {
  const theme = useTheme();

  const { columns, sort } = props;

  return (
    <TableHead>
      <TableRow>
        {columns.map((column, index) => (
          <TableCell
            key={`${column.id.toString()}-${index}`}
            align={column.align}
            padding={column.padding}
            sortDirection={
              sort && sort.orderBy.toString().toLocaleLowerCase() === column.orderBy.toString().toLocaleLowerCase()
                ? sort.order
                : false
            }
            style={{
              maxWidth: column.width,
              minWidth: column.width,
            }}
            className={column.className}
          >
            <div>
              {column.disableSort || !sort ? (
                <Box component="span" sx={{ color: theme.palette.text.primary, whiteSpace: "nowrap" }}>
                  {column.label}
                </Box>
              ) : (
                <TableSortLabel
                  active={sort.orderBy.toString().toLocaleLowerCase() === column.orderBy.toString().toLocaleLowerCase()}
                  direction={
                    sort.orderBy.toString().toLocaleLowerCase() === column.orderBy.toString().toLocaleLowerCase()
                      ? sort.order
                      : ORDER.ASC
                  }
                  onClick={() => {
                    const isAsc =
                      sort.orderBy.toString().toLocaleLowerCase() === column.orderBy.toString().toLocaleLowerCase() &&
                      sort.order === ORDER.ASC;
                    sort.handleSortBy(isAsc ? ORDER.DESC : ORDER.ASC, column.orderBy);
                  }}
                >
                  <Box component="span" sx={{ color: theme.palette.text.primary, whiteSpace: "nowrap" }}>
                    {column.label}
                  </Box>
                  {sort.orderBy.toString().toLocaleLowerCase() === column.orderBy.toString().toLocaleLowerCase() &&
                  !column.disableSort ? (
                    <Box component="span" sx={visuallyHidden}>
                      {sort.orderBy === ORDER.DESC ? "sorted descending" : "sorted ascending"}
                    </Box>
                  ) : null}
                </TableSortLabel>
              )}
            </div>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
};
