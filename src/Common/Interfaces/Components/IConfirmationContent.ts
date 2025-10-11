import { CONFIRMATION_TYPES } from "Common/Constants";

export interface IConfirmationContent {
  event: CONFIRMATION_TYPES;
  title: string;
  message: React.ReactNode;
  confirmButtonText: string;
  cancelButtonText?: string;
  disabledConfirmButton?: boolean;
  disabledCancelButton?: boolean;
  hideCancelButton?: boolean;
  isLoadingConfirmButton?: boolean;
  dialogWidth?: "xs" | "sm" | "md" | "lg" | "xl";
}
