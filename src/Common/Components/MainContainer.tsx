import { Box, BoxProps, useTheme } from "@mui/material";

export const MainContainer: React.FC<
  BoxProps & {
    customHeight?: string;
    hideBackground?: boolean;
  }
> = (props) => {
  const { children, sx, hideBackground, ...rest } = props;
  const theme = useTheme();
  return (
    <Box
      px={3}
      py={2}
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        background: hideBackground ? "none" : theme.palette.common.white,
        overflow: "auto",
        position: "relative",
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
};
