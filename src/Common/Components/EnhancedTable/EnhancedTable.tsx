import {
  Box,
  Skeleton,
  SxProps,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Theme,
  useTheme,
} from "@mui/material";
import { EnhancedTableHead } from "./EnhancedTableHead";
import { IColumn, ITablePagination, ITableSort } from "Common/Interfaces";
import { EnhancedTablePagination } from "./EnhancedTablePagination";
import { NoDataFoundImage } from "Common/Assets";
import React from "react";
import { StateMessage } from "../StateMessage";

interface IEnhancedTableProps<T> {
  tableName: string;
  columns: Array<IColumn<T>>;
  data: Array<T>;
  isLoading?: boolean;
  headerHide?: boolean;
  paginationHide?: boolean;
  tableContainerSx?: SxProps<Theme>;
  pagination?: ITablePagination;
  sort?: ITableSort<T>;
  noDataMessage?: string;
  isCellsEditable?: boolean;
  rowKey: (row: T) => React.Key;
  rowSx?: (row: T, theme: Theme) => SxProps<Theme> | undefined;
  columnKey: (column: IColumn<T>) => React.Key;
  onRowClick?: (row: T) => void;
}

export const EnhancedTable = <T,>(props: IEnhancedTableProps<T>) => {
  const {
    tableName,
    columns,
    data,
    isLoading,
    headerHide,
    paginationHide,
    tableContainerSx,
    pagination,
    sort,
    noDataMessage,
    isCellsEditable,
    rowKey,
    rowSx,
    columnKey,
    onRowClick,
  } = props;

  const theme = useTheme();

  const renderTable = () => (
    <Table aria-labelledby={tableName} size="small" stickyHeader={true}>
      {!headerHide ? <EnhancedTableHead<T> columns={columns} sort={sort} /> : null}
      {!isLoading && (
        <TableBody>
          {data.map((row: T, rowIndex: number) => {
            return (
              <TableRow
                hover
                key={rowKey(row)}
                onClick={() => {
                  onRowClick?.(row);
                }}
                sx={{
                  cursor: onRowClick ? "pointer" : "default",
                }}
              >
                {columns.map((column: IColumn<T>, colIndex: number) => (
                  <TableCell
                    key={columnKey(column)}
                    id={`${column.id.toString()}-${rowIndex}-${colIndex}`}
                    align={column.align}
                    component="td"
                    scope="row"
                    sx={{
                      maxWidth: column.width,
                      ...(isCellsEditable && {
                        verticalAlign: "top",
                        paddingY: "10px",
                      }),
                      ...rowSx?.(row, theme),
                    }}
                    padding={column.padding}
                    className={column.className}
                  >
                    {column.render(row, colIndex, rowIndex)}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      )}
    </Table>
  );

  if (data.length === 0 && !isLoading) {
    return (
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        <StateMessage
          image={<NoDataFoundImage />}
          smallSize
          message={noDataMessage ?? "No Data to Display"}
          secondaryMessage="This list has no data."
          sx={{
            "@media print": {
              display: "none",
            },
          }}
        />
      </Box>
    );
  }

  return (
    <>
      <TableContainer sx={tableContainerSx}>
        {renderTable()}
        {isLoading && (
          <Box pt={1} pb={8}>
            <Skeleton animation="wave" width="20%" />
            <Skeleton animation="wave" width="30%" />
            <Skeleton animation="wave" width="40%" />
          </Box>
        )}
      </TableContainer>

      {!paginationHide && pagination ? <EnhancedTablePagination {...pagination} isLoading={isLoading ?? false} /> : null}
    </>
  );
};
