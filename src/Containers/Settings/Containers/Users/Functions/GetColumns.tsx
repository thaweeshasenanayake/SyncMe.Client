import { ColumnWrapper, ContextMenuIconButton, UserAvatarListItem } from "Common/Components";
import { IColumn, IUser } from "Common/Interfaces";

interface IGetColumns {
  openedMenuId: number;
  userId: number;
  handleContextMenuButtonClick: (event: React.MouseEvent<HTMLButtonElement>, row: IUser) => void;
}

export function getColumns(props: IGetColumns): IColumn<IUser>[] {
  const { openedMenuId, userId, handleContextMenuButtonClick } = props;
  return [
    {
      id: "displayName",
      label: "Name",
      orderBy: "firstName",
      disableSort: false,
      align: "left",
      padding: "normal",
      width: "250px",
      render: (row) => <UserAvatarListItem primaryValue={`${row.firstName} ${row.lastName}`} />,
    },
    {
      id: "email",
      label: "Email",
      orderBy: "email",
      disableSort: false,
      align: "left",
      padding: "normal",
      width: "250px",
      render: (row) => <ColumnWrapper value={row.email ?? "-"} />,
    },
    {
      id: "role",
      label: "Role",
      orderBy: "role",
      disableSort: false,
      align: "left",
      padding: "normal",
      width: "250px",
      render: (row) => <ColumnWrapper value={row.role?.title ?? "-"} />,
    },

    {
      id: "id",
      label: "",
      orderBy: "",
      disableSort: true,
      align: "left",
      padding: "normal",
      width: "70px",

      render: (row) => (
        <ContextMenuIconButton
          onClick={(e) => handleContextMenuButtonClick(e, row)}
          active={openedMenuId === row.id}
          disabled={userId === row.id}
          tooltipTitle="Click to view the additional available action(s)"
        />
      ),
    },
  ];
}
