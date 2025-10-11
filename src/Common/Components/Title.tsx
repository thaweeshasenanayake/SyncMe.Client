import { Box, BoxProps, Tooltip, Typography } from "@mui/material";

interface ITitle extends BoxProps {
  title: string;
  tooltipleTitle: string;
}

export const Title = (props: ITitle) => {
  const { title, tooltipleTitle, ...rest } = props;
  return (
    <Box
      sx={{
        display: "flex",
        flexGrow: 0,
      }}
      {...rest}
    >
      <Tooltip title={tooltipleTitle}>
        <Typography variant="subtitle1" fontWeight={"fontWeightSemiBold"} mb={2}>
          {title}
        </Typography>
      </Tooltip>
    </Box>
  );
};
