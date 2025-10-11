import { MoreVert } from "@mui/icons-material";
import { Box, Breadcrumbs, IconButton, ListItemText, Stack, SxProps, Theme, Tooltip, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { To } from "react-router";
import { RouterLinkBehavior } from "./RouterLinkBehavior";

interface IBreadcrumbItem {
  label: string;
  to?: To;
}

interface IMainTitle {
  title?: string;
  description?: string;
  sx?: SxProps<Theme>;
  onMoreClick?: (event: React.MouseEvent<HTMLElement>) => void;
  hideMoreButton?: boolean;
  isOpenContextMenu?: boolean;
  pt?: number;
  px?: number;
  enlargeDescription?: boolean;
  breadcrumbItems?: IBreadcrumbItem[];
}

export const MainTitle: React.FC<IMainTitle> = (props) => {
  const {
    title,
    breadcrumbItems,
    onMoreClick,
    pt,
    px,
    description,
    hideMoreButton,
    isOpenContextMenu,
    enlargeDescription,
    sx,
  } = props;

  return (
    <Grid px={px ?? 3} pt={pt ?? 2} container wrap="nowrap" sx={{ ...sx }}>
      <Grid size={{ xs: 8, md: 6 }}>
        <ListItemText
          primary={
            <Stack width={"100%"} direction="row" spacing={2} alignItems="center">
              <Tooltip title={title} arrow>
                {!breadcrumbItems ? (
                  <Typography
                    noWrap
                    sx={(theme) => ({
                      fontSize: theme.typography.pxToRem(20),
                      fontWeight: theme.typography.fontWeightSemiBold,
                      color: theme.palette.primary.dark,
                      textTransform: "capitalize",
                    })}
                  >
                    {title}
                  </Typography>
                ) : (
                  <Breadcrumbs aria-label="breadcrumb">
                    {breadcrumbItems.map((item) => (
                      <span key={item.label}>
                        {item.to ? (
                          <Typography
                            component={RouterLinkBehavior}
                            noWrap
                            sx={(theme) => ({
                              fontSize: theme.typography.pxToRem(18),
                              fontWeight: theme.typography.fontWeightSemiBold,
                              textDecoration: "none",
                              color: theme.palette.grey[600],
                              textTransform: "capitalize",
                              "&:hover": {
                                textDecoration: "underline",
                              },
                            })}
                            to={item.to}
                          >
                            {item.label}
                          </Typography>
                        ) : (
                          <Typography
                            noWrap
                            sx={(theme) => ({
                              fontSize: theme.typography.pxToRem(20),
                              fontWeight: theme.typography.fontWeightSemiBold,
                              color: theme.palette.primary.dark,
                              textTransform: "capitalize",
                            })}
                          >
                            {item.label}
                          </Typography>
                        )}
                      </span>
                    ))}
                  </Breadcrumbs>
                )}
              </Tooltip>
              {onMoreClick && !hideMoreButton && (
                <Box>
                  <Tooltip title={"Click to view the additional available action(s)"} placement="right" arrow>
                    <IconButton
                      size="small"
                      onClick={(event) => {
                        onMoreClick(event);
                      }}
                      sx={(theme) => ({
                        backgroundColor: isOpenContextMenu ? theme.palette.grey[300] : "none",
                      })}
                    >
                      <MoreVert fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              )}
            </Stack>
          }
          secondary={
            <Tooltip arrow title={description}>
              <span>{description}</span>
            </Tooltip>
          }
          slotProps={{
            primary: {
              noWrap: true,
              sx(theme) {
                return {
                  fontSize: theme.typography.pxToRem(16),
                  fontWeight: theme.typography.fontWeightMedium,
                };
              },
            },
            secondary: {
              noWrap: true,
              sx(theme) {
                return {
                  ...(enlargeDescription && { fontSize: theme.typography.pxToRem(18), mt: 0.5 }),
                };
              },
            },
          }}
          sx={{
            my: 0,
          }}
        />
      </Grid>
    </Grid>
  );
};
