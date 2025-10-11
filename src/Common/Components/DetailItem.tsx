import { Stack, Tooltip, Typography, Grid2Props } from "@mui/material";
import Grid from "@mui/material/Grid2";

interface IDetailItem extends Grid2Props {
  label?: string;
  value?: string | number;
  tooltipTitle?: string;
  isParagraph?: boolean;
  element?: React.ReactNode;
}

export const DetailItem = (props: IDetailItem) => {
  const { label, value, tooltipTitle, isParagraph, element, ...rest } = props;

  return (
    <Grid {...rest}>
      <Stack spacing={0.5}>
        {label && <Typography fontWeight={"fontWeightSemiBold"}>{label}</Typography>}
        {element ? (
          <>{element}</>
        ) : (
          <span>
            <Tooltip title={tooltipTitle ?? value}>
              <Typography
                color={"GrayText"}
                noWrap={!isParagraph}
                sx={{
                  ...(isParagraph && {
                    wordBreak: "break-word",
                  }),
                  maxWidth: "100%",
                  width: "fit-content",

                  "@media print": {
                    wordBreak: "break-word",
                    whiteSpace: "pre-wrap",
                  },
                }}
              >
                {value === "" ? "-" : value}
              </Typography>
            </Tooltip>
          </span>
        )}
      </Stack>
    </Grid>
  );
};
