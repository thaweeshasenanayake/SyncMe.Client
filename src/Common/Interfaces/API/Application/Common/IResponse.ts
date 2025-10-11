import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { IErrorDetail } from "Common/Interfaces";

export type IResponse<T> =
  | {
      data: T;
      error?: IErrorDetail;
    }
  | {
      data: undefined;
      error: FetchBaseQueryError | SerializedError;
    };
