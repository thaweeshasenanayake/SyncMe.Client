export interface IUpdateUserCommand {
  firstName: string;
  lastName: string;
  roleId: number;
  moduleIds: number[] | null;
}
