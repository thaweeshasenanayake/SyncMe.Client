import { ArrowOutwardOutlined } from "@mui/icons-material";
import { Button, ButtonProps } from "@mui/material";

export const ExpandListColumnButton = (props: ButtonProps) => {
  return (
    <Button
      variant="text"
      endIcon={<ArrowOutwardOutlined />}
      sx={{
        minWidth: "0px",
        padding: "0px",
        "&:hover": {
          backgroundColor: "transparent",
          textDecoration: "underline",
        },
      }}
      {...props}
    />
  );
};
