import CloseIcon from "@mui/icons-material/Close";
import { Box } from "@mui/material";
import Modal from "@mui/material/Modal";
import Stack from "@mui/material/Stack";
import {
  DataGrid,
  GridColDef,
  GridColumnVisibilityModel,
  GridFilterModel,
  GridRowSelectionModel,
  GridRowsProp,
} from "@mui/x-data-grid";
import React, { ReactElement, useState } from "react";
import { useTranslation } from "react-i18next";
import { closeIconStyle, modalStyle } from "../../../theme/app-style";
import Toast, { SEVERITY } from "../Dialog/Alert/alert";
import { CustomToolbar } from "./customToolbar";

interface Props {
  rowData?: GridRowsProp[] | any;
  columnDefs?: GridColDef[] | any;
  idProp?: string;
  children?: ReactElement | any;
  pageTitle?: string;
  paginationModel?: {
    page: number;
    pageSize: number;
  };
  tooltipTitle?: string;
  editType?: string;
  initialState?: any;
  actionMethod?: any;
  modalSize?: "sm" | "md" | "lg" | "xl";
  rowCount?: number;
  rowHeight?: "auto";
  onCellClick?: any;
  handlePaginationModel?: (x: any) => void;
  handleRowClick?: (event: any) => void;
  pageSizeOptions?: number[];
  showAddButton?: boolean;
  rowSelection?: boolean;
  rowSelectionModel?: GridRowSelectionModel[] | any;
  handleRowSelectionModelChange?: (x: any) => void;
  isLoading?: boolean;
  paginationMode?: "client" | "server";
  sx?: any;
}

export function LazyGridComponent({
  isLoading = false,
  rowData,
  rowCount,
  paginationModel = {
    page: 0,
    pageSize: 5,
  },
  columnDefs = [],
  idProp = "name",
  children = "",
  pageTitle,
  rowSelection,
  tooltipTitle,
  editType = "modal",
  paginationMode = "server",
  initialState = {},
  actionMethod = null,
  modalSize = "md",
  handlePaginationModel,
  handleRowSelectionModelChange,
  pageSizeOptions = [10, 25, 50, 100],
  rowSelectionModel,
  showAddButton = false,
  sx = {},
}: Props) {
  const { t } = useTranslation();
  const [rows, setRows] = React.useState<any>([]);
  const [openAction, setOpenAction] = React.useState(false);
  const [editRows, setEditRows] = React.useState(rows);
  const [cols, setCols] = useState(columnDefs);
  const [quickFilterText, setQuickFilterText] = React.useState<GridFilterModel>(
    {
      items: [],
      quickFilterValues: [],
    }
  );
  const [columnVisibilityModel, setColumnVisibilityModel] =
    React.useState<GridColumnVisibilityModel>({});
  const [toast, setToast] = useState({
    open: false,
    message: "",
    color: SEVERITY.SUCCESS,
  });
  const MINIMUM_PER_PAGE_OF_ROWS = 10;

  React.useEffect(() => {
    setRows(rowData);
    setCols(columnDefs);
  }, [rowData, columnDefs]);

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

  const handleRowAction = (action, id) => {
    if (action === "edit") {
      setOpenAction(true);
      const updatedData = rows.filter((x) => x[idProp] == id);
      setEditRows(updatedData);
    }
  };

  const handleClose = () => {
    setOpenAction(false);
    setEditRows([]);
  };

  const handleGetRowId = (item: any) => {
    return item?.[idProp];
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

  const handleSuccess = (message) => {
    handleClose();
    setToast({
      message,
      open: true,
      color: SEVERITY.SUCCESS,
    });
  };

  const handleError = (message) => {
    setToast({
      message,
      open: true,
      color: SEVERITY.ERROR,
    });
  };

  return (
    <>
      <Box
        sx={{
          height: "500px",
          width: "100%",
        }}
      >
        <DataGrid
          disableVirtualization
          rows={rows || []}
                 sx={sx}

          columns={cols}
          {...(paginationMode === "server" ? { rowCount } : {})}
          pagination
          pageSizeOptions={
            rowCount && rowCount >= MINIMUM_PER_PAGE_OF_ROWS
              ? pageSizeOptions
              : []
          }
          paginationModel={paginationModel}
          paginationMode={paginationMode}
          onPaginationModelChange={(newPageSize) =>
            handlePaginationModel?.(newPageSize)
          }
          rowSelection={rowSelection}
          rowSelectionModel={rowSelectionModel}
          onRowSelectionModelChange={(newRowSelectionModel) =>
            handleRowSelectionModelChange?.(newRowSelectionModel)
          }
          filterMode="client"
          filterModel={quickFilterText}
          onFilterModelChange={onFilterChange}
          checkboxSelection={false}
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
              setOpenAction: setOpenAction,
              children,
              pageTitle,
              tooltipTitle,
              showAddButton: showAddButton,
            },
          }}
          initialState={initialState}
          getRowId={handleGetRowId}
          disableColumnFilter
          disableColumnMenu={true}
          hideFooterSelectedRowCount={true}
          columnVisibilityModel={columnVisibilityModel}
          loading={isLoading}
          // rowHeight={() => rowHeight}
          getRowHeight={() => "auto"}
        />
      </Box>

      {editType === "modal" && (
        <Modal
          onClose={(_, reason) => {
            if (reason === "backdropClick") {
              handleClose();
            }
          }}
          open={openAction}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={modalStyle(modalSize)} id="modal-modal-description">
            <CloseIcon
              sx={closeIconStyle}
              onClick={handleClose}
              fontSize="small"
              style={{ marginTop: "20px", marginRight: "10px" }}
            ></CloseIcon>
            {children &&
              React.cloneElement(children, {
                row: editRows?.[0],
                handleSuccess,
                handleError,
              })}
          </Box>
        </Modal>
      )}
      {toast.open && <Toast openState={[toast, setToast]} />}
    </>
  );
}

export default LazyGridComponent;
