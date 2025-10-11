export const isFilterValueChecked = (valueId: number | string, queryParam?: string) => {
  return queryParam ? queryParam.split(",").includes(valueId.toString()) : false;
};
