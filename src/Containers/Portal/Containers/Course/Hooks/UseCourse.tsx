import { APP_DEFAULTS, DASHBOARD_ROUTES } from "Common/Constants";
import { useParams } from "react-router";
import { useGetActivitiesQuery } from "Store/Services/Activities";
import { useGetModuleByIdQuery } from "Store/Services/Modules";

export const useCourse = () => {
  const { courseId } = useParams<{ [DASHBOARD_ROUTES.COURSE]: string }>();
  const courseIdNumber = Number(courseId);

  // Fetch Details Of Course
  const { data: courseDetails, isLoading: isCourseDetailsLoading } = useGetModuleByIdQuery(courseIdNumber, {
    skip: !courseIdNumber || isNaN(courseIdNumber) || courseIdNumber <= 0,
  });

  // Get Activities of Course
  const {
    data: activitiesData,
    isLoading: isGetActivitiesLoading,
    isFetching: isFetchingActivities,
  } = useGetActivitiesQuery(
    {
      offset: 0,
      limit: APP_DEFAULTS.DEFAULT_ROWS_PER_PAGE * 20,
      search: "",
      sortBy: "0",
      orderBy: "StartDate",
      modules: courseIdNumber ? courseIdNumber.toString() : "",
      activityTypes: "",
    },
    {
      skip: !courseIdNumber || isNaN(courseIdNumber) || courseIdNumber <= 0 || !courseDetails,
    }
  );

  const { data: activities } = activitiesData ?? {};

  return {
    courseDetails,
    isCourseDetailsLoading,
    activities,
    isGetActivitiesLoading,
    isFetchingActivities,
  };
};
