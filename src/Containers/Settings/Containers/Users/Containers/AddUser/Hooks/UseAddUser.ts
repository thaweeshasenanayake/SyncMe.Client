import { DRAWER_TYPES } from "Common/Constants";
import { useGetAllModulesQuery } from "Store/Services/Modules";
import { useGetAllRolesQuery } from "Store/Services/Roles";
import { useGetUserByIdQuery } from "Store/Services/Users";

export const useAddUser = (open: boolean, selectedUserId: number, type: DRAWER_TYPES | null) => {
  // Get Roles
  const { data: roles, isLoading: isRoleLoading } = useGetAllRolesQuery();

  // Get Modules
  const { data: modules, isLoading: isModulesLoading } = useGetAllModulesQuery();

  // Get User Details In Edit Mode
  const { data: userDetails, isLoading: isUserLoading } = useGetUserByIdQuery(selectedUserId, {
    skip: type !== DRAWER_TYPES.EDIT || !open || selectedUserId === 0,
  });

  return {
    modules,
    isModulesLoading,
    roles,
    isRoleLoading,
    userDetails,
    isUserLoading,
  };
};
