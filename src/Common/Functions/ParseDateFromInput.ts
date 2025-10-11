export const parseDateFromInput = (dateString: string): Date | undefined => {
  const date = new Date(dateString);
  return isNaN(date.getTime()) ? undefined : date;
};

export const formatDateForInput = (date?: Date): string => {
  return date ? date.toISOString().slice(0, 10) : "";
};
