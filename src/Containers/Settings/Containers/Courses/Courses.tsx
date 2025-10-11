import { Box } from "@mui/material";
import { DataGridLoading, EnhancedTable, MainContainer, MainTitle } from "Common/Components";
import { IModule } from "Common/Interfaces";
import { getColumns } from "./Functions";
import { useCourses } from "./Hooks";

function Courses() {
  const { modules, isModulesLoading } = useCourses();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
      }}
    >
      <MainTitle title="Courses" />

      <MainContainer flexGrow={1}>
        <DataGridLoading isLoading={isModulesLoading}>
          <EnhancedTable<IModule>
            tableName={"moudle-list-table"}
            columns={getColumns()}
            data={modules ?? []}
            rowKey={(row) => row.id}
            columnKey={(column) => column.id}
            isLoading={isModulesLoading}
            paginationHide
          />
        </DataGridLoading>
      </MainContainer>
    </Box>
  );
}

export default Courses;
