import { OrderType } from "./OrderType";

export interface ITableSort<T> {
  order: OrderType;
  orderBy: keyof T | string;
  handleSortBy: (order: OrderType, property: keyof T | string) => void;
}
