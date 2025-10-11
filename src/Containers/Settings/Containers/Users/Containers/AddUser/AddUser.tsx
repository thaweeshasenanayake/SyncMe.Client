import {
  DataGridLoading,
  EnhancedMultipleAutocomplete,
  EnhancedSingleAutocomplete,
  FormContent,
  FormFooter,
  FormHeader,
} from "Common/Components";
import React from "react";
import { IAddUser, IFormState } from "./Interfaces";
import { Formik } from "formik";
import { Stack, TextField } from "@mui/material";
import { IModule, IRole } from "Common/Interfaces";
import { useAddUser } from "./Hooks";
import { getInitialValues } from "./Functions";
import { ValidationSchema } from "./Validations";
import { Add, Update } from "./Repository";
import { useAddUserMutation, useUpdateUserMutation } from "Store/Services/Users";
import { DRAWER_TYPES } from "Common/Constants";

export const AddUser: React.FC<IAddUser> = (props) => {
  const { title, open, type, userId, handleCancelConfirmationDialogOpen, handleClose, handleOpenSnackbar } = props;

  const { modules, isModulesLoading, roles, isRoleLoading, userDetails, isUserLoading } = useAddUser(open, userId, type);

  const [addUser] = useAddUserMutation();
  const [updateUser] = useUpdateUserMutation();
  return (
    <Formik<IFormState>
      enableReinitialize
      validateOnBlur
      validateOnChange
      validateOnMount
      initialValues={getInitialValues(userDetails)}
      validationSchema={ValidationSchema}
      onSubmit={async (values, { setSubmitting }) => {
        if (type === DRAWER_TYPES.EDIT && userId > 0) {
          const command = Update.call(values);

          await updateUser([command, userId])
            .unwrap()
            .then(() => {
              handleOpenSnackbar("Successfully updated user", true);
              handleClose();
            })
            .catch((error) => {
              handleOpenSnackbar(error.message, false);
            });
        }

        if (type === DRAWER_TYPES.ADD) {
          const command = Add.call(values);

          await addUser(command)
            .unwrap()
            .then(() => {
              handleOpenSnackbar("Successfully added user", true);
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
          <>
            {console.log("values", values)}
            {console.log("errors", errors)}
          </>
          <FormHeader title={title} handleClose={handleCancelConfirmationDialogOpen} disabled={isSubmitting} />
          <FormContent>
            <DataGridLoading isLoading={isModulesLoading || isRoleLoading || isUserLoading}>
              <Stack spacing={2}>
                <TextField
                  id="firstName"
                  name="firstName"
                  label="First Name"
                  required
                  value={values.firstName}
                  onChange={(e) => setFieldValue("firstName", e.target.value)}
                  onBlur={handleBlur}
                  error={touched.firstName && !!errors.firstName}
                  helperText={errors.firstName && touched.firstName ? errors.firstName : ""}
                  disabled={isSubmitting}
                />

                <TextField
                  id="lastName"
                  name="lastName"
                  label="Last Name"
                  required
                  value={values.lastName}
                  onChange={(e) => setFieldValue("lastName", e.target.value)}
                  onBlur={handleBlur}
                  error={touched.lastName && !!errors.lastName}
                  helperText={errors.lastName && touched.lastName ? errors.lastName : ""}
                  disabled={isSubmitting}
                />

                <TextField
                  id="email"
                  name="email"
                  label="Email"
                  required
                  value={values.email}
                  onChange={(e) => setFieldValue("email", e.target.value)}
                  onBlur={handleBlur}
                  error={touched.email && !!errors.email}
                  helperText={errors.email && touched.email ? errors.email : ""}
                  disabled={isSubmitting || type === DRAWER_TYPES.EDIT}
                />

                <EnhancedSingleAutocomplete<IRole>
                  id="role"
                  label="Role"
                  placeholder="Select Role"
                  required
                  value={values.role}
                  options={roles ?? []}
                  filterSelectedOptions
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  getOptionLabel={(option) => option.title ?? ""}
                  getOptionKey={(option) => option.id}
                  onChange={(_e, value) => {
                    setFieldValue("role", value);
                  }}
                  onBlur={handleBlur}
                  error={touched.role && !!errors.role}
                  helperText={errors.role && touched.role ? errors.role : ""}
                  disabled={isSubmitting}
                />

                {values.role?.id === 2 && (
                  <EnhancedMultipleAutocomplete<IModule>
                    id="modules"
                    multiple
                    label="Select Modules"
                    value={values.modules}
                    options={modules ?? []}
                    filterSelectedOptions
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    getOptionLabel={(option) => option.formattedName ?? ""}
                    getOptionKey={(option) => option.id}
                    onChange={(_e, value) => {
                      setFieldValue("modules", value);
                    }}
                    onBlur={handleBlur}
                    error={touched.modules && !!errors.modules}
                    helperText={
                      errors.modules && touched.modules && typeof errors.modules === "string"
                        ? errors.modules?.toString()
                        : ""
                    }
                    disabled={isSubmitting}
                  />
                )}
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
