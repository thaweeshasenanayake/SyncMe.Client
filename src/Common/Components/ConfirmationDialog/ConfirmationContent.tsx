import { Box, Typography, useTheme } from "@mui/material";

interface IDeleteConfirmationContent {
  title: string;
  value: string;
  hasQuestionMark?: boolean;
}

export const ConfirmationContent = (props: IDeleteConfirmationContent) => {
  const { title, value, hasQuestionMark = true } = props;
  const theme = useTheme();

  return (
    <Box display="flex" justifyContent="center">
      <Typography>
        {title}
        <Typography component={"span"} display="inline" fontWeight={theme.typography.fontWeightMedium}>
          {` ${value}`}
        </Typography>{" "}
        {hasQuestionMark && " ?"}
      </Typography>
    </Box>
  );
};
