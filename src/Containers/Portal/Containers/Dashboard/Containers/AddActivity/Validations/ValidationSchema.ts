import * as Yup from "yup";

export const ValidationSchema = Yup.object().shape({
  module: Yup.object().required("Module is required"),
  activityType: Yup.object().required("Activity Type is required"),
  description: Yup.string().required("Description is required"),
  startDateTime: Yup.date().required("Start Date Time is required"),
  endDateTime: Yup.date().required("End Date Time is required"),
});
