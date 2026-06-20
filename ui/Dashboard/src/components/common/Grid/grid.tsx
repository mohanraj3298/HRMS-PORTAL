import { Box } from "@mui/material";
import Stack from "@mui/material/Stack";
import {
  DataGrid,
  GridColDef,
  GridColumnVisibilityModel,
  GridFilterModel,
  GridRowModel,
  GridRowModes,
  GridRowModesModel,
  GridRowsProp,
  GridValidRowModel,
} from "@mui/x-data-grid";
import { GridApiCommunity } from "@mui/x-data-grid/models/api/gridApiCommunity";
import isEqual from "lodash/isEqual";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { CustomToolbar } from "./customToolbar";

interface Props {
  rowData?: GridRowsProp[];
  columnDefs?: GridColDef[];
  initialState?: any;
  loading?: boolean;
  idProp?: any;
  className?: any;
  actionMethod?: any;
  gridApiRef?: React.MutableRefObject<GridApiCommunity>;
  isSubmitDisabled?: boolean;
  setIsSubmitDisabled?: (isDisabled: boolean) => void;
}

export function GridComponent({
  rowData,
  columnDefs,
  initialState = null,
  actionMethod = null,
  loading = false,
  idProp = "id",
  className,
  gridApiRef,
  setIsSubmitDisabled,
}: Props) {
  const { t } = useTranslation();
  const [rows, setRows] = useState<GridRowsProp[]>([] as any);
  const [cols, setCols] = useState<GridColDef[]>(columnDefs as any);
  const [paginationModel, setPaginationModel] = React.useState({
    pageSize: 5,
    page: 0,
  });
  const [rowModesModel, setRowModesModel] = React.useState<GridRowModesModel>(
    {}
  );
  const [quickFilterText, setQuickFilterText] = React.useState<GridFilterModel>(
    {
      items: [],
      quickFilterValues: [],
    }
  );
  const [columnVisibilityModel, setColumnVisibilityModel] =
    React.useState<GridColumnVisibilityModel>({});

  React.useEffect(() => {
    setColumnVisibilityModel(
      Object.fromEntries(
        cols.map((x: any) => [x?.field?.split(" ")?.join(""), !x?.hideable])
      )
    );
  }, [cols]);

  React.useEffect(() => {
    if (actionMethod) {
      actionMethod.current = handleRowAction;
    }
  });

  React.useEffect(() => {
    setRows(rowData || []);
  }, [rowData]);

  const handleGetRowId = (item) => {
    return item[idProp];
  };

  const handleRowAction = (action, id) => {
    if (action === "edit") {
      setRowModesModel((prevModesModel) => {
        const updatedModes = { ...prevModesModel };
        Object.keys(updatedModes).forEach((key) => {
          updatedModes[key] = { mode: GridRowModes.View };
        });
        updatedModes[id] = { mode: GridRowModes.Edit };
        return updatedModes;
      });
    } else if (action === "add") {
      handleAddRow(id);
    } else if (
      action === "delete" &&
      new Object(rows.find((x) => x[idProp] == id)).hasOwnProperty("isNew")
    ) {
      setRows(rows.filter((row: any) => row.id !== id));
    }
  };

  const handleRowModesModelChange = (newRowModesModel: GridRowModesModel) => {
    setRowModesModel(newRowModesModel);
  };

  const handleRowEditStart = (params, event) => {
    event.defaultMuiPrevented = true;
    const newRowModesModel = { ...rowModesModel };
    Object.keys(newRowModesModel).forEach((id) => {
      newRowModesModel[id] = {
        mode: id ? GridRowModes.Edit : GridRowModes.View,
      };
    });
  };

  const handleRowEditStop = (params, event) => {
    event.defaultMuiPrevented = true;
    const editedRow = params.row;
    const updatedRow = processRowUpdate(editedRow);

    const isDataChanged = !isEqual(editedRow, updatedRow);
    if (isDataChanged) {
      setRowModesModel({
        ...rowModesModel,
        [updatedRow[idProp]]: { mode: GridRowModes.View },
      });
    }
    setIsSubmitDisabled?.(isDataChanged);
  };

  const processRowUpdate = (newRow: GridRowModel) => {
    const updatedRow = { ...newRow, isNew: false };
    setRows(rows.map((row: any) => (row.id === newRow.id ? updatedRow : row)));
    return updatedRow;
  };

  const handleAddRow = (id) => {
    console.log("handleAddRow", id);

    const emptyRow: GridValidRowModel = {
      [idProp]: id,
      isNew: true,
      ...cols.reduce((acc, col) => ({ ...acc, [col.field]: "" }), {}),
    };
    setRows((oldRows: any) => {
      return [...oldRows, emptyRow];
    });
    setRowModesModel((oldModels) => {
      const oldModel = { ...oldModels };
      Object.keys(oldModel).forEach((key) => {
        oldModel[key] = { mode: GridRowModes.View };
      });
      oldModel[id] = { mode: GridRowModes.Edit };
      return oldModel;
    });
  };

  const handleColumnChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    columnObj: any
  ) => {
    setCols([...columnObj]);
  };

  const onFilterChange = React.useCallback((filterModel: GridFilterModel) => {
    setQuickFilterText({
      items: [],
      quickFilterValues: filterModel?.quickFilterValues,
    });
  }, []);

  return (
    <>
      <Box sx={{ height: "100%", width: "100%" }}>
        <DataGrid
          disableVirtualization
          rows={rows || []}
          columns={cols}
          pageSizeOptions={rows?.length > 5 ? [5, 10, 15] : []}
          paginationModel={paginationModel}
          onPaginationModelChange={(newPageSize) =>
            setPaginationModel(newPageSize)
          }
          disableRowSelectionOnClick
          editMode="row"
          rowModesModel={rowModesModel}
          onRowModesModelChange={handleRowModesModelChange}
          onRowEditStart={handleRowEditStart}
          onRowEditStop={handleRowEditStop}
          processRowUpdate={processRowUpdate}
          apiRef={gridApiRef}
          filterMode="client"
          filterModel={quickFilterText}
          onFilterModelChange={onFilterChange}
          slots={{
            toolbar: CustomToolbar,
            noRowsOverlay: () => (
              <Stack height="100%" alignItems="center" justifyContent="center">
                {t("no_records_found")}
              </Stack>
            ),
            noResultsOverlay: () => (
              <Stack height="100%" alignItems="center" justifyContent="center">
                {t("no_records_found")}
              </Stack>
            ),
          }}
          slotProps={{
            toolbar: {
              showQuickFilter: true,
              gridColumns: cols,
              handleColumnChange: handleColumnChange,
            },
          }}
          initialState={initialState}
          getRowId={handleGetRowId}
          disableColumnFilter
          disableColumnMenu
          hideFooterSelectedRowCount={true}
          columnVisibilityModel={columnVisibilityModel}
          loading={loading}
          getRowHeight={() => "auto"}
        />
      </Box>
    </>
  );
}

export default GridComponent;
