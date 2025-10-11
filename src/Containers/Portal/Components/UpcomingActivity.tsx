import { Box, Chip, Typography } from "@mui/material";
import { CalendarOutlined, ClockOutlined } from "Icons/Icons";
import { Stack } from "@mui/system";
import { AuthComponent, ContextMenuIconButton } from "Common/Components";
import { FC } from "react";
import { IActivity } from "Common/Interfaces";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { ACTIVITY_PERMISSIONS } from "Common/Constants";

dayjs.extend(utc);

interface IUpcomingActivityProps {
  activity: IActivity;
  selected?: boolean;
  handleContextMenuButtonClick?: React.MouseEventHandler<HTMLButtonElement>;
}

// Utility function to format the date (e.g., "22 March 2025")
const getFormattedDate = (dateString: string): string => {
  return dayjs.utc(dateString).local().format("DD MMMM YYYY");
};

// Utility function to extract and format time (e.g., "10:30 PM")
const getFormattedTime = (dateString: string): string => {
  return dayjs.utc(dateString).local().format("hh:mm A");
};

export const UpcomingActivity: FC<IUpcomingActivityProps> = (props) => {
  const { activity, selected, handleContextMenuButtonClick } = props;

  // Extract formatted date and times using dayjs
  const formattedDate = getFormattedDate(activity.startDate ?? "");
  const startTime = getFormattedTime(activity.startDate ?? "");
  const endTime = getFormattedTime(activity.endDate ?? "");

  return (
    <Box
      sx={(theme) => ({
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        gap: 1,
        padding: theme.spacing(2),
        minWidth: 400,
        borderRadius: theme.shape.borderRadius,
        border: `1px solid ${theme.palette.grey[300]}`,
      })}
    >
      <Stack width={"100%"} direction="row" spacing={2} alignItems="flex-start" justifyContent="space-between">
        <Stack spacing={1}>
          <Chip
            icon={<CalendarOutlined />}
            label={
              <Typography variant="body2" fontWeight={"fontWeightSemiBold"} color="grey.600">
                {formattedDate}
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
          <Chip
            icon={<ClockOutlined />}
            label={
              <Typography variant="body2" fontWeight={"fontWeightSemiBold"} color="grey.600">
                {startTime} - {endTime}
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
        </Stack>
        {handleContextMenuButtonClick && (
          <AuthComponent featurePermissions={[ACTIVITY_PERMISSIONS.DELETE, ACTIVITY_PERMISSIONS.UPDATE]}>
            <ContextMenuIconButton onClick={handleContextMenuButtonClick} active={selected} />
          </AuthComponent>
        )}
      </Stack>

      <Stack mt={2}>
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
    </Box>
  );
};
