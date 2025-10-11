import { IUser } from "Common/Interfaces";
import { IFormState } from "../Interfaces";

export const getInitialValues = (userDetails?: IUser): IFormState => {
  if (userDetails) {
    return {
      email: userDetails.email ?? "",
      firstName: userDetails.firstName ?? "",
      lastName: userDetails.lastName ?? "",
      role: userDetails.role ?? null,
      modules: userDetails.modules ?? [],
    };
  }
  // Default values for the form
  return {
    email: "",
    firstName: "",
    lastName: "",
    role: null,
    modules: [],
  };
};
