import { TypographyOptions } from "@mui/material/styles/createTypography";
import { FONT_WEIGHTS } from "./Constants";

export const TYPOGRAPHY_OVERRIDES: TypographyOptions = {
  htmlFontSize: 16,
  fontSize: 14,
  fontFamily: '"Inter", sans-serif',
  fontWeightLight: FONT_WEIGHTS.LIGHT,
  fontWeightRegular: FONT_WEIGHTS.REGULAR,
  fontWeightMedium: FONT_WEIGHTS.MEDIUM,
  fontWeightSemiBold: FONT_WEIGHTS.SEMI_BOLD,
  fontWeightBold: FONT_WEIGHTS.BOLD,
  button: {
    textTransform: "none",
  },
};
