import { Divider, Typography } from "@mui/material";

interface IFormSubTitleProps {
  subtitle: string;
}

export const FormSubTitle = (props: IFormSubTitleProps) => {
  const { subtitle } = props;
  return (
    <Divider sx={{ mt: 2 }}>
      <Typography
        variant="body2"
        sx={{
          border: "1px solid #E0E0E0",
          py: 0.5,
          px: 2,
          borderRadius: "50px",
        }}
      >
        {subtitle}
      </Typography>
    </Divider>
  );
};
