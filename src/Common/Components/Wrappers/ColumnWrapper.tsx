import { Box, BoxProps, Tooltip, Typography } from "@mui/material";
import React from "react";

interface IColumnWrapper extends BoxProps {
  value?: string | number | null;
  element?: React.ReactNode | null;
  tooltip?: string | number | null;
  isStrikethrough?: boolean;
}
export const ColumnWrapper = ({ value, element, tooltip, className, isStrikethrough }: IColumnWrapper) => {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-start" }}>
      <Tooltip
        title={tooltip ?? value}
        slotProps={{
          popper: {
            disablePortal: true,
            modifiers: [
              {
                name: "preventOverflow",
                enabled: true,
              },
            ],
          },
        }}
      >
        {!element ? (
          <Typography
            component={"p"}
            noWrap
            sx={{ textDecoration: isStrikethrough ? "line-through" : "none" }}
            className={className}
          >
            {value}
          </Typography>
        ) : (
          <React.Fragment>{element}</React.Fragment>
        )}
      </Tooltip>
    </Box>
  );
};
