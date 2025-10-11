import React from "react";
import { Snackbar as MuiSnackbar, Alert, Typography } from "@mui/material";
import { CircularProgressWithLabel } from "./CircularProgressWithLabel";

interface IProgresSnackbar {
  open: boolean;
  message?: string;
  progress?: number;
}

export const ProgresSnackbar: React.FC<IProgresSnackbar> = (props) => {
  const { open, message, progress } = props;

  return (
    <MuiSnackbar
      open={open}
      autoHideDuration={3000}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
      sx={(theme) => ({
        "&.MuiSnackbar-root": {
          top: theme.spacing(7),
        },
        "& .MuiAlert-icon": {
          alignItems: "center",
        },
      })}
    >
      <Alert
        severity={"info"}
        sx={{ width: "100%", display: "flex", alignItems: "center" }}
        icon={<CircularProgressWithLabel value={progress ?? 0} />}
      >
        <Typography>{message}</Typography>
      </Alert>
    </MuiSnackbar>
  );
};
