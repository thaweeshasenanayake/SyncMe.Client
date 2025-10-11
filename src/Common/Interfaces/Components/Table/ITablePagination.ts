export interface ITablePagination {
  rowsPerPage: number;
  totalCount: number;
  currentPage: number;
  handlePageChange: (pageNumber: number) => void;
}
