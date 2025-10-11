export interface IAddUserCommand {
  email: string;
  firstName: string;
  lastName: string;
  roleId: number;
  moduleIds: number[] | null;
}
