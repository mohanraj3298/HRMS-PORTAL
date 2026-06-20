import { Box } from "@mui/material";
import { getData } from "Dashboard/appData";
import { ConfirmationDialog } from "Dashboard/dialogs";
import { Role } from "Dashboard/enums";
import LazyGrid from "Dashboard/lazyGrid";
import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { LEAVE_TYPES } from "../../common/QueryKeys";
import LeaveTypeUpsert from "../../components/LeaveType/upsert/upsert";
import UseLeaveTypeApi from "../../hooks/api/LeaveTypeApi";
import { actionColumn, columns } from "./columns";

const LeaveType = () => {
  const user = getData("userMsalData");
  let role = user?.idTokenClaims?.roles[0];
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { useListLeaveTypes, useDeleteLeaveType } = UseLeaveTypeApi();
  const { data: leaveTypes } = useListLeaveTypes();
  const { mutate: mutateDelete } = useDeleteLeaveType();
  const actionMethod = React.useRef<any>(null);
  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: 10,
  });
  const [dialogOpenState, setDialogOpenState] = React.useState<any>({
    action: "",
    row: {},
  });

  const handlePaginationModel = (newPaginationModel) => {
    setPaginationModel(newPaginationModel);
  };

  const handleActionClick = (actionName, params) => {
    if (actionName === "edit") {
      actionMethod.current(actionName, params?.id);
      return;
    }
    setDialogOpenState({
      action: actionName,
      row: params?.row,
    });
  };

  const callback = () => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [LEAVE_TYPES] });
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
    <Box>
      <LazyGrid
        rowData={leaveTypes}
        columnDefs={[
          ...columns(t),
          actionColumn(handleActionClick, role, Role),
        ]}
        rowCount={leaveTypes?.length}
        paginationModel={paginationModel}
        handlePaginationModel={handlePaginationModel}
        pageSizeOptions={[10, 20, 50]}
        actionMethod={actionMethod}
        idProp="id"
        showAddButton={role === Role.Admin}
        tooltipTitle={`${t("add")} ${t("leave_type")}`}
        pageTitle={t("leave_types")}
        paginationMode="client"
      >
        <LeaveTypeUpsert />
      </LazyGrid>
      {dialogOpenState?.action === "delete" && (
        <ConfirmationDialog
          onOpen={dialogOpenState?.action === "delete"}
          handleClose={handleConfirmationClose}
          titleContent={{ title: t("leave_type_confirmation_title") }}
          text={t("leave_type_confirmation_message")}
          actions={["Cancel", "Delete"]}
        />
      )}
    </Box>
  );
};

export default LeaveType;
