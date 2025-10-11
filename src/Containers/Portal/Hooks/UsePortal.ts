import { useGetAllModulesQuery } from "Store/Services/Modules";

export const usePortal = () => {
  // Fetch Module List
  const { data: moduleList, isLoading: isModuleListLoading } = useGetAllModulesQuery();
  return {
    moduleList,
    isModuleListLoading,
  };
};
