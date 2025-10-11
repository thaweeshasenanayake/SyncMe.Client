import { ColumnWrapper } from "Common/Components";
import { IColumn, IModule } from "Common/Interfaces";

export function getColumns(): IColumn<IModule>[] {
  return [
    {
      id: "displayName",
      label: "Name",
      orderBy: "firstName",
      disableSort: false,
      align: "left",
      padding: "normal",
      width: "250px",
      render: (row) => <ColumnWrapper value={row.displayName} />,
    },
    {
      id: "department",
      label: "Department",
      orderBy: "department",
      disableSort: false,
      align: "left",
      padding: "normal",
      width: "250px",
      render: (row) => <ColumnWrapper value={row.department?.displayName ?? "-"} />,
    },
  ];
}
