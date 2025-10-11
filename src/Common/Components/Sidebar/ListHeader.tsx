import { ListSubheader, ListSubheaderProps, Typography } from "@mui/material";

interface IListHeader extends ListSubheaderProps {
  title: string;
}

export const ListHeader = (props: IListHeader) => {
  const { title, sx, ...rest } = props;
  return (
    <ListSubheader
      sx={{
        paddingBottom: 1,
        position: "relative",
        ...sx,
      }}
      {...rest}
    >
      <Typography variant={"body2"} fontWeight={"fontWeightBold"} color="grey.500" textTransform={"uppercase"}>
        {title}
      </Typography>
    </ListSubheader>
  );
};
