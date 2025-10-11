export interface IAutocompleteFilterOption {
  label: string;
  value: string | number;
}

export interface IAutocompleteFilterValue<T> {
  value: IAutocompleteFilterOption | null;
  searchRTKQuery: (...arge: unknown[]) => unknown;
  initialSearchQuery: unknown;
  transformResponse: (response: T) => IAutocompleteFilterOption[];
  label: string;
}
