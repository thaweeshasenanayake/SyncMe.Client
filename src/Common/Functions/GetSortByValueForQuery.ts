import { ORDER } from "Common/Constants";
import { OrderType } from "Common/Interfaces";

export const getSortByValueForQuery = (order: OrderType) => {
  switch (order) {
    case ORDER.ASC:
      return "1";
    case ORDER.DESC:
      return "0";
    default:
      return "1";
  }
};
