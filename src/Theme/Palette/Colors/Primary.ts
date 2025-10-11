import { darken, lighten, PaletteColorOptions } from "@mui/material";

const mainColor = "#2676F7";

export const primaryLight: PaletteColorOptions = {
  main: mainColor,
  light: lighten(mainColor, 0.3),
  dark: darken(mainColor, 0.2),
  contrastText: "#fff",
};

export const primaryDark: PaletteColorOptions = {
  main: "#004ba0",
  light: "#63a4ff",
  dark: "#004ba0",
  contrastText: "#fff",
};
