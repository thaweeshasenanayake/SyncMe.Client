import { DialogContentText, Typography } from "@mui/material";
import { CONFIRMATION_TYPES, UI_ELEMENTS } from "Common/Constants";
import { IActivity, IConfirmationContent } from "Common/Interfaces";

interface IGetConfirmationContent {
  activeElement: UI_ELEMENTS | null;
  dataRow: IActivity | null;
  isLoadingDeleteActivity: boolean;
}

export const getConfirmationContent = (props: IGetConfirmationContent): IConfirmationContent | null => {
  const { activeElement, isLoadingDeleteActivity } = props;
  switch (activeElement) {
    case UI_ELEMENTS.CANCEL_CONFIRMATION:
      return {
        title: "Unsaved Changes",
        message: <DialogContentText>Are you sure you want to cancel your changes ?</DialogContentText>,
        event: CONFIRMATION_TYPES.CANCEL,
        confirmButtonText: "Yes, Cancel",
        cancelButtonText: "No, Keep",
      };

    case UI_ELEMENTS.DELETE_CONFIRMATION:
      return {
        title: "Delete Activity",
        message: (
          <DialogContentText>
            Are you sure you want to delete
            <Typography component="span" display="inline" fontWeight={"fontWeightSemiBold"}>
              {` selected activity ? `}
            </Typography>
            This action cannot be undone.
          </DialogContentText>
        ),
        event: CONFIRMATION_TYPES.DELETE,
        confirmButtonText: "Yes, Delete",
        cancelButtonText: "No, Cancel",
        isLoadingConfirmButton: isLoadingDeleteActivity,
        disabledCancelButton: isLoadingDeleteActivity,
      };

    default:
      return null;
  }
};
