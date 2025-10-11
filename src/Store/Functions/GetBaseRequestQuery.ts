import { ISearchParam } from "Common/Interfaces";

export const getBaseRequestQuery = ({ offset, limit, sortBy, orderBy, search }: ISearchParam) =>
  `Offset=${offset}&Limit=${limit}&SortBy=${sortBy}&OrderBy=${orderBy}&Search=${encodeURIComponent(search)}`;
