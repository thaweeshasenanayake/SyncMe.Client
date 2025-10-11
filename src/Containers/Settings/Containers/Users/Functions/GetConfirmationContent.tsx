import { DialogContentText } from "@mui/material";
import { ConfirmationContent } from "Common/Components";
import { CONFIRMATION_TYPES, UI_ELEMENTS } from "Common/Constants";
import { IConfirmationContent, IUser } from "Common/Interfaces";

interface IGetConfirmationContent {
  activeElement: UI_ELEMENTS | null;
  dataRow: IUser | null;
  isLoadingDeleteUser: boolean;
}

export const getConfirmationContent = (props: IGetConfirmationContent): IConfirmationContent | null => {
  const { activeElement, dataRow, isLoadingDeleteUser } = props;
  switch (activeElement) {
    case UI_ELEMENTS.DELETE_CONFIRMATION:
      return {
        title: "Delete Confirmation !",
        message: (
          <ConfirmationContent
            title="The user will lose access. Are you sure you want to delete "
            value={`${dataRow?.firstName} ${dataRow?.lastName}`}
          />
        ),
        event: CONFIRMATION_TYPES.DELETE,
        confirmButtonText: "Delete",
        cancelButtonText: "Cancel",
        isLoadingConfirmButton: isLoadingDeleteUser,
        disabledCancelButton: isLoadingDeleteUser,
      };

    case UI_ELEMENTS.CANCEL_CONFIRMATION:
      return {
        title: "Confirm Cancellation !",
        message: (
          <DialogContentText component={"span"}>
            Changes you made so far will not be saved. Are you sure you want to cancel ?
          </DialogContentText>
        ),
        event: CONFIRMATION_TYPES.CANCEL,
        confirmButtonText: "Yes",
        cancelButtonText: "No",
      };

    default:
      return null;
  }
};
