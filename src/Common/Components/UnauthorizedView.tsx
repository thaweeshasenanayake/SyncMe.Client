import { Stack, Typography, Button, Box } from "@mui/material";
import { UnAuthorizedImage } from "Common/Assets";
import { MAIN_ROUTES } from "Common/Constants";
import { useNavigate } from "react-router";

export const UnauthorizedView = () => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
      }}
    >
      <UnAuthorizedImage
        style={{
          height: "150px",
        }}
      />
      <Stack alignItems="center">
        <Typography variant="subtitle1" color="primary.dark">
          Not Authorized
        </Typography>

        <Typography variant="body2" color="grey.700" textAlign="center" lineHeight={1.75}>
          Sorry, you are not authorized to view this page.
        </Typography>

        <Button
          variant="contained"
          color="primary"
          sx={{
            px: 4,
            mt: 4,
          }}
          onClick={() => navigate(MAIN_ROUTES.ROOT)}
        >
          Back to Home
        </Button>
      </Stack>
    </Box>
  );
};
