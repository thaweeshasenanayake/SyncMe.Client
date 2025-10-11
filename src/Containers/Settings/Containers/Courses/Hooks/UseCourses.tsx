import { useGetAllModulesQuery } from "Store/Services/Modules";

export const useCourses = () => {
  const { data: modules, isLoading: isModulesLoading } = useGetAllModulesQuery();

  return {
    modules,
    isModulesLoading,
  };
};
