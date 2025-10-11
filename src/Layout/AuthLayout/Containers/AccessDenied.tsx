import { AppBar, Box, Button, Stack, Toolbar, Typography } from "@mui/material";
import { AccessDeniedImage } from "Common/Assets";
import { useLogout } from "Common/Hooks";

export const AccessDenied = () => {
  const { handleLogout } = useLogout();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100vw",
        overflow: "hidden",
      }}
    >
      <AppBar
        component={"nav"}
        position="fixed"
        sx={{
          background: "none",
        }}
      >
        <Toolbar>
          <Typography variant="h5" color="grey.500" fontWeight={"fontWeightBold"}>
            Sync Me
          </Typography>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ width: "100%" }}>
        <Toolbar />
        <Box
          sx={(theme) => ({
            width: "100%",
            height: `calc(100vh - ${theme.mixins.toolbar.minHeight}px)`,
          })}
        >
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
            <AccessDeniedImage
              sx={(theme) => ({
                fontSize: theme.spacing(34),
                color: theme.palette.primary.main,
              })}
            />
            <Stack alignItems="center">
              <Typography variant="h5" fontWeight="fontWeightSemiBold" color="primary.main">
                Access Denied
              </Typography>

              <Typography color="grey.600" component="p" textAlign="center" mt={1} lineHeight={1.75}>
                You do not have permission to access this application.
                <br />
                Please contact your administrator for assistance.
              </Typography>

              <Button
                variant="contained"
                color="primary"
                sx={{
                  px: 3,
                  mt: 3,
                }}
                size="large"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
