import { Box } from "@mui/material";
import ConfirmationDialog from "Dashboard/confirmationDialog";
import LazyGridComponent from "Dashboard/lazyGrid";
import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { METADATA_KEY } from "../../common/QueryKeys";
import MetaDataUpsert from "../../components/MetaData";
import CollectionAPI from "../../hooks/api/collections";
import { Columns } from "./column";

const MetaDataPage = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const actionMethod = React.useRef<any>(null);
  const { useListMetaData, useDeleteMetaData } = CollectionAPI();
  const { data: metaDataCollections } = useListMetaData();
  const { mutate: mutateDelete } = useDeleteMetaData();
  const [dialogOpen, setDialogOpen] = React.useState<any>({
    action: "",
    row: {},
  });

  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: 10,
  });
  const handlePaginationModel = (newPaginationModel) => {
    setPaginationModel(newPaginationModel);
  };
  const handleActionClick = (actionName, params) => {
    if (actionName === "edit") {
      actionMethod.current(actionName, params?.id);
      return;
    }
    setDialogOpen({
      action: actionName,
      row: params?.row,
    });
  };

  const deleteCallback = () => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [METADATA_KEY] });
    },
    onError: (errorResponse) => {
      console.log(
        "errorResponse",
        errorResponse?.response?.data?.error?.message
      );
    },
  });

  const handleConfirmationClose = (value) => {
    if (value) {
      mutateDelete(dialogOpen?.row?.name, deleteCallback());
    }
    setDialogOpen({
      action: "",
      row: {},
    });
  };

  return (
    <Box sx={{ padding: "20px" }}>
      <LazyGridComponent
        rowData={metaDataCollections}
        columnDefs={Columns(t, handleActionClick)}
        rowCount={metaDataCollections?.length}
        paginationModel={paginationModel}
        handlePaginationModel={handlePaginationModel}
        pageSizeOptions={[10, 20, 50]}
        actionMethod={actionMethod}
        showAddButton={true}
        idProp="id"
        tooltipTitle={t("meta_data_add_tooltip")}
        pageTitle={t("meta_data")}
        paginationMode="client"
      >
        <MetaDataUpsert />
      </LazyGridComponent>
      {dialogOpen?.action === "delete" && (
        <ConfirmationDialog
          onOpen={dialogOpen?.action === "delete"}
          handleClose={handleConfirmationClose}
          titleContent={{ title: t("meta_data_confirmation_title") }}
          text={t("meta_data_confirmation_message")}
          actions={["Cancel", "Delete"]}
        />
      )}
    </Box>
  );
};

export default MetaDataPage;
