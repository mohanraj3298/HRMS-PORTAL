import { Box } from "@mui/material";
import { getData } from "Dashboard/appData";
import { ConfirmationDialog } from "Dashboard/dialogs";
import { Role } from "Dashboard/enums";
import LazyGrid from "Dashboard/lazyGrid";
import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { HOLIDAYS_KEY } from "../../common/QueryKeys";
import HolidayUpsert from "../../components/Holiday";
import UseHolidayApi from "../../hooks/api/HolidayApi";
import { actionColumn, columns } from "./columns";

const Holiday = () => {
  const { t } = useTranslation();
  const user = getData("userMsalData");
  let role = user?.idTokenClaims?.roles[0];
  const queryClient = useQueryClient();
  const { useListHolidays, useDeleteHoliday } = UseHolidayApi();
  const { data: holidays, isLoading } = useListHolidays();
  const { mutate: mutateDelete } = useDeleteHoliday();
  const actionMethod = React.useRef<any>(null);
  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: 10,
  });
  const [dialogOpenState, setDialogOpenState] = React.useState<any>({
    action: "",
    row: {},
  });

  const handleActionClick = (actionName, params) => {
    if (actionName !== "delete") {
      actionMethod.current(actionName, params?.id);
      return;
    }
    setDialogOpenState({
      action: actionName,
      row: params?.row,
    });
  };

  const handlePaginationModel = (newPaginationModel) => {
    setPaginationModel(newPaginationModel);
  };

  const callback = () => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [HOLIDAYS_KEY] });
    },
    onError: (errorResponse) => {
      console.log("errorResponse", errorResponse);
    },
  });

  const handleConfirmationClose = (value) => {
    if (value) {
      mutateDelete(dialogOpenState?.row?.id, callback());
    }
    setDialogOpenState({
      action: "",
      row: {},
    });
  };

  return (
    <Box
      sx={{
        padding: "20px",
      }}
    >
      <LazyGrid
        rowData={holidays}
        columnDefs={[
          ...columns(t),
          role === Role.Admin && actionColumn(handleActionClick, role, Role),
        ]}
        rowCount={holidays?.length}
        paginationModel={paginationModel}
        handlePaginationModel={handlePaginationModel}
        pageSizeOptions={[10, 25, 50, 100]}
        idProp="id"
        isLoading={isLoading}
        actionMethod={actionMethod}
        showAddButton={role === Role.Admin}
        tooltipTitle={`${t("add")} ${t("holiday")}`}
        pageTitle={t("holidays")}
        paginationMode="client"
      >
        <HolidayUpsert />
      </LazyGrid>
      {dialogOpenState?.action === "delete" && (
        <ConfirmationDialog
          onOpen={dialogOpenState?.action === "delete"}
          handleClose={handleConfirmationClose}
          titleContent={{ title: t("holiday_confirmation_title") }}
          text={t("holiday_confirmation_message")}
          actions={["Cancel", "Delete"]}
        />
      )}
    </Box>
  );
};

export default Holiday;
