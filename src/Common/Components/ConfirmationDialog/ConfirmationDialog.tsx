import { Button, Dialog, DialogActions, DialogContent, Stack, Theme, Typography, useTheme } from "@mui/material";
import { CONFIRMATION_TYPES, DIALOG_EVENT } from "Common/Constants";
import { WarningRounded } from "@mui/icons-material";
import { IConfirmationContent } from "Common/Interfaces";
import React from "react";

interface IGenerateIconAndStyles {
  icon: React.ReactNode;
  bordeColor: string;
  buttonColor: "error" | "warning" | "info" | "success" | "inherit" | "primary" | "secondary";
}

interface IConfirmationDialogProps {
  open: boolean;
  dialogEvent: (event: DIALOG_EVENT) => void;
  confirmationContent: IConfirmationContent | null;
}

const generateIconAndStyles = (event: CONFIRMATION_TYPES, theme: Theme): IGenerateIconAndStyles => {
  switch (event) {
    case CONFIRMATION_TYPES.DELETE:
    case CONFIRMATION_TYPES.DISABLE:
      return {
        icon: <WarningRounded color="error" sx={{ fontSize: 30 }} />,
        bordeColor: theme.palette.error.light,
        buttonColor: "error",
      };
    case CONFIRMATION_TYPES.CANCEL:
    case CONFIRMATION_TYPES.RESET:
      return {
        icon: <WarningRounded color="warning" sx={{ fontSize: 30 }} />,
        bordeColor: theme.palette.warning.light,
        buttonColor: "warning",
      };
    case CONFIRMATION_TYPES.ENABLE:
      return {
        icon: <WarningRounded color="success" sx={{ fontSize: 30 }} />,
        bordeColor: theme.palette.success.light,
        buttonColor: "success",
      };
    default:
      return {
        icon: <WarningRounded color="info" sx={{ fontSize: 30 }} />,
        bordeColor: theme.palette.info.light,
        buttonColor: "info",
      };
  }
};

export const ConfirmationDialog = React.memo((props: IConfirmationDialogProps) => {
  const { open, dialogEvent, confirmationContent } = props;
  const theme = useTheme();

  const { icon, bordeColor, buttonColor } = generateIconAndStyles(
    confirmationContent?.event ?? CONFIRMATION_TYPES.DELETE,
    theme
  );

  return (
    <Dialog
      aria-labelledby="confirm-dialog-title"
      open={open}
      maxWidth="xs"
      fullWidth
      sx={(theme) => ({
        ".MuiDialog-paper": {
          borderTop: `${theme.spacing(0.5)} solid ${bordeColor}`,
        },
      })}
    >
      {confirmationContent && (
        <>
          <DialogContent
            sx={{
              py: 3,

              overflowWrap: "break-word",
            }}
          >
            <Stack direction="row" alignItems="flex-start" spacing={2}>
              {icon}
              <Stack spacing={1.5} sx={{ overflowWrap: "break-word", width: 360 }}>
                <Typography id="confirm-dialog-title" variant="h6" fontWeight="fontWeightSemiBold">
                  {confirmationContent.title}
                </Typography>
                <>{confirmationContent.message}</>
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button
              id="cancel-button"
              onClick={() => dialogEvent(DIALOG_EVENT.CANCEL)}
              variant="outlined"
              disabled={confirmationContent.disabledCancelButton}
            >
              {confirmationContent.cancelButtonText}
            </Button>
            <Button
              id="confirm-button"
              onClick={() => dialogEvent(DIALOG_EVENT.CONFIRM)}
              color={buttonColor}
              variant="contained"
              autoFocus
              loading={confirmationContent.isLoadingConfirmButton}
              disabled={confirmationContent.disabledConfirmButton}
            >
              {confirmationContent.confirmButtonText}
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
});
