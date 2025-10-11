import {
  DataGridLoading,
  EnhancedDateTimePicker,
  EnhancedSingleAutocomplete,
  FormContent,
  FormFooter,
  FormHeader,
} from "Common/Components";
import React from "react";
import { IAddActivity, IFormState } from "./Interfaces";
import { Formik } from "formik";
import { getInitialValues } from "./Functions";
import { Stack, TextField } from "@mui/material";
import { IActivityType, IModule } from "Common/Interfaces";
import { useAddActivityMutation, useUpdateActivityMutation } from "Store/Services/Activities";
import { ValidationSchema } from "./Validations";
import { Add, Update } from "./Repository";
import { useAddActivity } from "./Hooks";
import dayjs from "dayjs";
import { DRAWER_TYPES } from "Common/Constants";

export const AddActivity: React.FC<IAddActivity> = (props) => {
  const { title, type, selectedActivity, handleCancelConfirmationDialogOpen, handleOpenSnackbar, handleClose } = props;

  const { modules, isModulesLoading, activityTypes, isActivityTypesLoading } = useAddActivity();

  const [addActivity] = useAddActivityMutation();
  const [updateActivity] = useUpdateActivityMutation();
  return (
    <Formik<IFormState>
      enableReinitialize
      validateOnBlur
      validateOnChange
      validateOnMount
      initialValues={getInitialValues(type, selectedActivity)}
      validationSchema={ValidationSchema}
      onSubmit={async (values, { setSubmitting }) => {
        if (type === DRAWER_TYPES.EDIT && selectedActivity) {
          const command = Update.call(values);

          await updateActivity([command, selectedActivity.id])
            .unwrap()
            .then(() => {
              handleOpenSnackbar("Successfully updated activity", true);
              handleClose();
            })
            .catch((error) => {
              handleOpenSnackbar(error.message, false);
            });
        }

        if (type === DRAWER_TYPES.ADD) {
          const command = Add.call(values);

          await addActivity(command)
            .unwrap()
            .then(() => {
              handleOpenSnackbar("Successfully added activity", true);
              handleClose();
            })
            .catch((error) => {
              handleOpenSnackbar(error.message, false);
            });
        }

        setSubmitting(false);
      }}
    >
      {({ values, isSubmitting, errors, touched, setFieldValue, handleSubmit, handleBlur }) => (
        <React.Fragment>
          <FormHeader title={title} handleClose={handleCancelConfirmationDialogOpen} disabled={isSubmitting} />
          <FormContent>
            <DataGridLoading isLoading={isModulesLoading || isActivityTypesLoading}>
              <Stack spacing={2}>
                <EnhancedSingleAutocomplete<IModule>
                  id="module"
                  label="Module"
                  placeholder="Select Module"
                  required
                  value={values.module}
                  options={modules ?? []}
                  filterSelectedOptions
                  isOptionEqualToValue={(option, value) => option.code === value.code}
                  getOptionLabel={(option) => option.formattedName ?? ""}
                  getOptionKey={(option) => option.id}
                  onChange={(_e, value) => {
                    setFieldValue("module", value);
                  }}
                  onBlur={handleBlur}
                  error={touched.module && !!errors.module}
                  helperText={errors.module && touched.module ? errors.module : ""}
                  disabled={isSubmitting || type === DRAWER_TYPES.EDIT}
                />

                <EnhancedSingleAutocomplete<IActivityType>
                  id="activityType"
                  label="Activity Type"
                  placeholder="Select Activity Type"
                  required
                  value={values.activityType}
                  options={activityTypes ?? []}
                  filterSelectedOptions
                  isOptionEqualToValue={(option, value) => option.code === value.code}
                  getOptionLabel={(option) => option.title ?? ""}
                  getOptionKey={(option) => option.code ?? ""}
                  onChange={(_e, value) => setFieldValue("activityType", value)}
                  onBlur={handleBlur}
                  error={touched.activityType && !!errors.activityType}
                  helperText={errors.activityType && touched.activityType ? errors.activityType : ""}
                  disabled={isSubmitting || type === DRAWER_TYPES.EDIT}
                />

                <TextField
                  id="description"
                  name="description"
                  label="Description"
                  required
                  value={values.description}
                  onChange={(e) => setFieldValue("description", e.target.value)}
                  onBlur={handleBlur}
                  error={touched.description && !!errors.description}
                  helperText={errors.description && touched.description ? errors.description : ""}
                  disabled={isSubmitting}
                />

                <TextField
                  id="location"
                  name="location"
                  label="Location"
                  value={values.location}
                  onChange={(e) => setFieldValue("location", e.target.value)}
                  onBlur={handleBlur}
                  error={touched.location && !!errors.location}
                  helperText={errors.location && touched.location ? errors.location : ""}
                  disabled={isSubmitting}
                />

                <EnhancedDateTimePicker
                  id="startDateTime"
                  name="startDateTime"
                  required
                  label="Start Date Time"
                  value={values.startDateTime}
                  onChange={(value) => setFieldValue("startDateTime", value)}
                  onBlur={(e) => {
                    handleBlur(e);
                  }}
                  minDate={dayjs()}
                  maxDate={values.endDateTime ?? undefined}
                  error={touched.startDateTime && !!errors.startDateTime}
                  helperText={errors.startDateTime && touched.startDateTime ? errors.startDateTime : ""}
                  disabled={isSubmitting}
                />
                <EnhancedDateTimePicker
                  id="endDateTime"
                  name="endDateTime"
                  required
                  label="End Date Time"
                  value={values.endDateTime}
                  onChange={(value) => setFieldValue("endDateTime", value)}
                  onBlur={(e) => {
                    handleBlur(e);
                  }}
                  minDate={values.startDateTime ?? dayjs()}
                  error={touched.endDateTime && !!errors.endDateTime}
                  helperText={errors.endDateTime && touched.endDateTime ? errors.endDateTime : ""}
                  disabled={isSubmitting}
                />
              </Stack>
            </DataGridLoading>
          </FormContent>
          <FormFooter
            buttons={[
              {
                label: "Cancel",
                variant: "text",
                onClick: handleCancelConfirmationDialogOpen,
                disabled: isSubmitting,
                hasGap: true,
              },
              {
                label: "Save",
                loadingButton: true,
                isLoading: isSubmitting,
                disabled: isSubmitting,
                onClick: () => handleSubmit(),
              },
            ]}
          />
        </React.Fragment>
      )}
    </Formik>
  );
};
