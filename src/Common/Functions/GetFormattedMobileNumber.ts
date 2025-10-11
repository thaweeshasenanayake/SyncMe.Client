export const getFormattedMobileNumber = (mobileNumber: string): string => {
  return mobileNumber.replace(/\s+/g, "");
};
