import { useGetActivityTypesQuery } from "Store/Services/Activities";
import { useGetAllModulesQuery } from "Store/Services/Modules";

export const useAddActivity = () => {
  // Get Modules
  const { data: modules, isLoading: isModulesLoading } = useGetAllModulesQuery();

  // Get Activity Types
  const { data: activityTypes, isLoading: isActivityTypesLoading } = useGetActivityTypesQuery();

  return {
    modules,
    isModulesLoading,
    activityTypes,
    isActivityTypesLoading,
  };
};
