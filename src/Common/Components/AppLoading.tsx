import { Box } from "@mui/material";
import Lottie from "lottie-react";
import syncMeLoading from "../Assets/SyncMeLoading.json";

export const AppLoading = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Lottie animationData={syncMeLoading} />
    </Box>
  );
};

export const SuspenseAppLoading = () => {
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Lottie animationData={syncMeLoading} />
    </div>
  );
};
