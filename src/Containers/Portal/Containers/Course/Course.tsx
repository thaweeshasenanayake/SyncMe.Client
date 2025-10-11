import { Box, Breadcrumbs, Button, Typography } from "@mui/material";
import { DataGridLoading, MainTitle, StateMessage } from "Common/Components";
import Grid from "@mui/material/Grid2";
import { MessageOutlined } from "Icons/Icons";
import { useCourse } from "./Hooks";
import React from "react";
import { UpcomingActivity } from "Containers/Portal/Components";

function Course() {
  const { courseDetails, isCourseDetailsLoading, activities, isFetchingActivities } = useCourse();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
      }}
    >
      <DataGridLoading
        isLoading={isCourseDetailsLoading}
        sx={{
          px: 3,
          pt: 2,
        }}
      >
        <React.Fragment>
          <Grid px={3} pt={2} container wrap="nowrap">
            <Grid size={{ xs: 8, md: 6 }}>
              <Breadcrumbs aria-label="cours-breadcrumb">
                <Typography>Courses</Typography>
                <Typography sx={{ color: "text.primary" }}>{courseDetails?.code}</Typography>
              </Breadcrumbs>
            </Grid>
          </Grid>
          <MainTitle title={courseDetails?.code ?? ""} description={courseDetails?.displayName} enlargeDescription />
          <Grid px={3} pt={5} container>
            <Grid size={{ xs: 12 }}>
              <Typography color="grey.600">Course Overview</Typography>
            </Grid>
          </Grid>
          <Grid px={3} pt={1} container spacing={1}>
            <Grid size={12} px={1}>
              <Button variant="text" color="primary" startIcon={<MessageOutlined />}>
                Anouncements
              </Button>
            </Grid>
            <Grid size={12} px={1}>
              <Button variant="text" color="primary" startIcon={<MessageOutlined />}>
                Course Information
              </Button>
            </Grid>
          </Grid>

          <Grid px={3} pt={5} container>
            <Grid size={{ xs: 8, md: 6 }}>
              <Typography color="grey.600">Scheduled Activities</Typography>
            </Grid>
          </Grid>
          <Box
            px={3}
            py={2}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              paddingBottom: 2,
              gap: 2,
              overflowY: "auto",
              height: "100%",
            }}
          >
            <DataGridLoading isLoading={isFetchingActivities}>
              {activities?.length === 0 && <StateMessage message="No scheduled activities" smallSize />}
              {activities?.map((activity) => (
                <UpcomingActivity key={activity.id} activity={activity} />
              ))}
            </DataGridLoading>
          </Box>
        </React.Fragment>
      </DataGridLoading>
    </Box>
  );
}

export default Course;
