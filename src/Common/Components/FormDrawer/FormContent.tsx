import { Box, BoxProps } from "@mui/material";

export const FormContent = (props: BoxProps) => {
  const { sx, children, ...rest } = props;
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        overflow: "auto",
        flex: 1,
        padding: 3,
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
};
