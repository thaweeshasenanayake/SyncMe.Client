export interface IErrorDetail {
  message: string;
  status: number;
  code?: string;
}

export interface IErrors {
  [key: string]: IErrorDetail[];
}

export interface IValidationException {
  errors: IErrors;
  title: string;
  status: number;
}

export interface INotFoundException {
  detail: string;
  title: string;
  status: number;
}

export interface IErrorResponse {
  status: number;
  data: IValidationException | INotFoundException;
}
