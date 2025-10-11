import { ORDER } from "Common/Constants";
import { OrderType } from "Common/Interfaces";

export const getOrderValueForSort = (sortBy: string | undefined): OrderType => {
  switch (sortBy) {
    case "1":
      return ORDER.ASC;
    case "0":
      return ORDER.DESC;
    default:
      return ORDER.ASC;
  }
};
