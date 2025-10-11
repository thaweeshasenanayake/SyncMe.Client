import { MoreVert } from "@mui/icons-material";
import { IconButton, IconButtonProps, Stack, Tooltip } from "@mui/material";

interface IContextMenuIconButtonProps extends IconButtonProps {
  shouldHide?: boolean;
  active?: boolean;
  tooltipTitle?: string;
}

export const ContextMenuIconButton: React.FC<IContextMenuIconButtonProps> = (props) => {
  const { shouldHide, active, tooltipTitle, onClick, disabled } = props;
  return (
    <Stack sx={{ direction: "row", alignItems: "flex-end", justifyContent: "flex-end" }}>
      <Tooltip title={tooltipTitle} placement="left">
        <span>
          <IconButton
            // id="context-menu-icon-button"
            onClick={onClick}
            sx={(theme) => ({
              visibility: shouldHide ? "hidden" : "visible",
              backgroundColor: active ? theme.palette.grey[200] : "transparent",
            })}
            disabled={disabled}
          >
            <MoreVert
              sx={{
                fontSize: 20,
                color: disabled ? "text.disabled" : "text.primary",
              }}
            />
          </IconButton>
        </span>
      </Tooltip>
    </Stack>
  );
};
