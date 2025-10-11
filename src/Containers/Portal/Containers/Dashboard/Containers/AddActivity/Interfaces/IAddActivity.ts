import { DRAWER_TYPES } from "Common/Constants";
import { IActivity } from "Common/Interfaces";

export interface IAddActivity {
  title: string;
  type: DRAWER_TYPES | null;
  selectedActivity: IActivity | null;
  handleClose: () => void;
  handleCancelConfirmationDialogOpen: () => void;
  handleOpenSnackbar: (message: string, isSuccess: boolean) => void;
}
