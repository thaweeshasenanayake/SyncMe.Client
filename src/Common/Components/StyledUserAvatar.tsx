import { Avatar, AvatarProps, styled } from "@mui/material";

export const StyledUserAvatar = styled(Avatar)<AvatarProps>(({ theme }) => ({
  width: theme.spacing(5),
  height: theme.spacing(5),
  [theme.breakpoints.down("sm")]: {
    width: theme.spacing(4),
    height: theme.spacing(4),
  },
  fontSize: theme.typography.body2.fontSize,
  backgroundColor: theme.palette.primary.dark,
  textTransform: "uppercase",
}));
