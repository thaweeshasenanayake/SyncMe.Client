import { Box } from "@mui/material";
import { MainTitle } from "Common/Components";

function Organization() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
      }}
    >
      <MainTitle title="Organization" />
    </Box>
  );
}

export default Organization;
