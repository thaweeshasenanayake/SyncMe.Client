import * as Yup from "yup";

export const ValidationSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Required email"),
  firstName: Yup.string().required("Required first name"),
  lastName: Yup.string().required("Required last name"),
  role: Yup.object().required("Required role"),
});
