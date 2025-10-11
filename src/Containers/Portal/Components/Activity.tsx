import { Box, Chip, Stack, Typography } from "@mui/material";
import { ContextMenuIconButton } from "Common/Components";
import { IActivity } from "Common/Interfaces";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { ClockOutlined } from "Icons/Icons";
import { FC } from "react";
import { CUSTOM_ELEVATIONS } from "Theme/Shadows";

dayjs.extend(utc);

interface IActivityProps {
  activity: IActivity;
  selected?: boolean;
  handleContextMenuButtonClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const getFormattedTime = (dateString: string): string => {
  const date = dayjs.utc(dateString).local(); // Convert to local time
  return date.format("hh:mm A");
};

export const Activity: FC<IActivityProps> = (props) => {
  const { activity, selected, handleContextMenuButtonClick } = props;

  const from = getFormattedTime(activity.startDate ?? "");
  const to = getFormattedTime(activity.endDate ?? "");
  return (
    <Box
      sx={(theme) => ({
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "flex-start",
        padding: theme.spacing(2),
        minHeight: 180,
        maxHeight: 300,
        width: 400,
        borderRadius: theme.shape.borderRadius,
        border: `1px solid ${theme.palette.grey[300]}`,
        backgroundColor: theme.palette.common.white,
        boxShadow: CUSTOM_ELEVATIONS.default,
      })}
    >
      <Stack width={"100%"} direction="row" spacing={2} alignItems="flex-start" justifyContent="space-between">
        <Stack width={"80%"}>
          <Typography variant="h6" fontWeight={"fontWeightSemiBold"} color="success.dark">
            {activity.module?.code ?? ""}
          </Typography>
          <Typography variant="body1" color="grey.800" noWrap>
            {activity.module?.displayName ?? ""}
          </Typography>

          <Stack py={2}>
            <Typography variant="body1" color="grey.600">
              {activity.activityType?.title ?? ""}
            </Typography>
            <Typography variant="body1" color="grey.700">
              {activity.description ?? ""}
            </Typography>
          </Stack>
        </Stack>
        <ContextMenuIconButton onClick={handleContextMenuButtonClick} active={selected} />
      </Stack>
      <Chip
        icon={<ClockOutlined />}
        label={
          <Typography variant="body2" fontWeight={"fontWeightSemiBold"} color="grey.600">
            {from} - {to}
          </Typography>
        }
        variant="outlined"
        size="medium"
        sx={(theme) => ({
          padding: theme.spacing(1),
          minHeight: 38,
          backgroundColor: theme.palette.common.white,
          borderRadius: theme.spacing(3),
        })}
      />
    </Box>
  );
};
