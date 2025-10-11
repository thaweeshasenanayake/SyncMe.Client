import { Button } from "@mui/material";
import Grid from "@mui/material/Grid2";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";

interface IBackButton {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}
export const BackButton = (props: IBackButton) => {
  const { onClick } = props;
  return (
    <Grid container px={1} pt={2}>
      <Grid size={12}>
        <Button
          variant="denseUnderlined"
          onClick={onClick}
          sx={(theme) => ({
            color: theme.palette.primary.main,
          })}
        >
          <ChevronLeftRoundedIcon sx={{ fontSize: 20 }} />
          Back
        </Button>
      </Grid>
    </Grid>
  );
};
