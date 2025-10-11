import { Box, Stack, StackProps, Typography, useTheme } from "@mui/material";

interface IStateMessageProps extends StackProps {
  image?: React.ReactNode;
  message?: string;
  smallSize?: boolean;
  secondaryMessage?: string;
}

export const StateMessage = (props: IStateMessageProps) => {
  const theme = useTheme();
  const { image, message, secondaryMessage, smallSize, children, ...rest } = props;
  return (
    <Stack direction="column" justifyContent="center" alignItems="center" spacing={2} {...rest}>
      {image && (
        <Box
          sx={(theme) => ({
            svg: {
              color: theme.palette.primary.main,
              fontSize: theme.typography.pxToRem(smallSize ? 75 : 150),
            },
          })}
        >
          {image}
        </Box>
      )}
      <Box>
        {message && (
          <Typography variant={smallSize ? "subtitle1" : "h6"} sx={{ color: theme.palette.grey[700] }}>
            {message}
          </Typography>
        )}
        {secondaryMessage && (
          <Typography variant="body2" color="grey.700" textAlign="center" lineHeight={1.5}>
            {secondaryMessage}
          </Typography>
        )}
      </Box>
      {children}
    </Stack>
  );
};
