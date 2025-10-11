import { DRAWER_TYPES } from "Common/Constants";

export interface IAddUser {
  open: boolean;
  title: string;
  userId: number;
  type: DRAWER_TYPES | null;
  handleClose: () => void;
  handleCancelConfirmationDialogOpen: () => void;
  handleOpenSnackbar: (message: string, isSuccess: boolean) => void;
}
