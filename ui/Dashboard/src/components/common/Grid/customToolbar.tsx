import AddCircleIcon from "@mui/icons-material/AddCircle";
import InsertDriveFileRoundedIcon from "@mui/icons-material/InsertDriveFileRounded";
import SettingsIcon from "@mui/icons-material/Settings";
import { Box, Button, IconButton, Paper, Typography } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import Popper from "@mui/material/Popper";
import {
  GridColDef,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import React, { useEffect, useState } from "react";
// import { useTranslation } from "react-i18next";
import { useTranslation } from "react-i18next";
import { color } from "../../../theme/base/light-colors";
import { CustomToolbarStyle, ToolbarQuickFilterStyle } from "../styles";

interface Props {
  gridColumns?: GridColDef[];
  handleColumnChange?: (event: any, columnList: any) => void;
  pageTitle?: string;
  tooltipTitle?: string;
  showQuickFilter?: boolean;
  showAddButton?: boolean;
  setOpenAction?: React.Dispatch<React.SetStateAction<boolean>>;
}

export function CustomToolbar({
  gridColumns,
  handleColumnChange,
  pageTitle,
  tooltipTitle,
  showQuickFilter = true,
  showAddButton,
  setOpenAction,
}: Props) {
  const exportOptions = {
    exportButton: {
      csv: true,
    },
  };
  const csvExportOptions = { fileName: pageTitle || "export" };
  const printOptions = {
    fileName: pageTitle || "print",
    hideFooter: true,
    hideToolbar: true,
  };

  const { t } = useTranslation();
  const [columnAnchorEl, setColumnAnchorEl] =
    React.useState<null | HTMLElement>(null);
  const openColumnSettings = Boolean(columnAnchorEl);
  const [addNewAnchorEl, setAddNewAnchorEl] = React.useState<null | any>(null);
  const openAddNew = Boolean(addNewAnchorEl);
  const id = openColumnSettings
    ? "column-settings"
    : openAddNew
    ? "add-new"
    : undefined;

  const [toolBarCols, setToolBarCols] = useState(gridColumns || []);

  useEffect(() => {
    setToolBarCols(gridColumns || []);
  }, [gridColumns]);

  const handleAddNew = (event: React.MouseEvent<HTMLElement>) => {
    setOpenAction?.(true);
    setAddNewAnchorEl(addNewAnchorEl ? null : event.currentTarget);
  };

  const handleColumnSettingsClick = (event: React.MouseEvent<HTMLElement>) => {
    setColumnAnchorEl(columnAnchorEl ? null : event.currentTarget);
  };

  const handleColumnSelectionOk = (event: any, columnList: any) => {
    if (handleColumnChange) {
      handleColumnChange(event, columnList);
    }
    setColumnAnchorEl(null);
  };

  const toggleColumnVisibility = (
    event: React.ChangeEvent<HTMLInputElement>,
    columnObj: any
  ) => {
    const column = toolBarCols?.find((x: any) => x.field === columnObj.field);

    if (column) {
      column.hideable = !column.hideable;
    }
    setToolBarCols([...toolBarCols]);
  };

  return (
    <>
      <GridToolbarContainer sx={CustomToolbarStyle}>
        <Typography
          variant="h6"
          sx={{ marginRight: "auto", color: color.gridPageTitle }}
        >
          {" "}
          {/* {pageTitle} */}
        </Typography>

        {showQuickFilter && (
          <GridToolbarQuickFilter
            debounceMs={200}
            sx={ToolbarQuickFilterStyle}
          />
        )}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingRight: "10px",
          }}
        >
          <IconButton
            onClick={handleColumnSettingsClick}
            title="Column Settings"
            style={{
              border: `2px solid ${color.success}`,
              backgroundColor: color.white,
            }}
          >
            <SettingsIcon color="disabled" style={{ color: color.success }} />
          </IconButton>
          {showAddButton && (
            <Button onClick={handleAddNew} title={tooltipTitle}>
              <AddCircleIcon />
            </Button>
          )}
          <Button title={"Export"}>
            {" "}
            <GridToolbarExport
              printOptions={printOptions}
              options={exportOptions}
              csvOptions={csvExportOptions}
              startIcon={
                <IconButton
                  style={{
                    border: `2px solid ${color.success}`,
                    backgroundColor: color.white,
                  }}
                >
                  <InsertDriveFileRoundedIcon
                    style={{ color: color.success }}
                  />
                </IconButton>
              }
            />{" "}
          </Button>
          <Popper
            id={id}
            open={openColumnSettings}
            anchorEl={columnAnchorEl}
            sx={{ zIndex: "1301" }}
            placement="right-start"
          >
            <Paper>
              <FormGroup sx={{ padding: "16px 25px" }}>
                <Typography variant="h6">{t("column_settings")}</Typography>
                {toolBarCols
                  ?.filter((item: any) => item.headerName)
                  ?.map((x: any, i: any) => (
                    <FormControlLabel
                      key={i}
                      control={
                        <Checkbox
                          checked={!x.hideable}
                          name={x.field}
                          onChange={(event) => toggleColumnVisibility(event, x)}
                        />
                      }
                      label={x?.headerName || x?.field}
                    />
                  ))}
                <Button
                  onClick={(event) =>
                    handleColumnSelectionOk(event, toolBarCols)
                  }
                >
                  {"ok"}
                </Button>
              </FormGroup>
            </Paper>
          </Popper>
        </Box>
      </GridToolbarContainer>
    </>
  );
}
