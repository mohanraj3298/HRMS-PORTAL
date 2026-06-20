import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import {
  GridActionsCellItem,
  GridColDef,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import React from "react";
import { VIEW_DATE_FORMAT } from "../../common/constant";
import { convertDateFormat } from "../../common/helpers";

export const columns = (t): GridColDef[] => {
  return [
    {
      field: "eventName",
      headerName: t("holiday_event_name"),
      width: 200,
      editable: false,
      hideable: false,
    },
    {
      field: "eventDate",
      headerName: t("holiday_event_date"),
      width: 200,
      editable: false,
      hideable: false,
      valueGetter: (value) => new Date(value),
      valueFormatter: (value) => convertDateFormat(value, VIEW_DATE_FORMAT),
    },
    {
      field: "optional",
      headerName: t("holiday_swapable"),
      width: 100,
      editable: false,
      hideable: false,
      renderCell: (params: GridRenderCellParams) =>
        params.value && <CheckCircleIcon color="success" fontSize="medium" />,
    },
  ];
};

export const actionColumn = (handleActionClick, role,Role) => {
  return {
    field: "actions",
    headerName: "Action",
    type: "actions",
    width: 150,
    editable: false,
    getActions: (params) => [
      <GridActionsCellItem
        icon={<EditOutlinedIcon />}
        label="Edit"
        onClick={() => handleActionClick("edit", params)}
        sx={{
          display: role !== Role.Employee ? "flex" : "none",
        }}
        showInMenu
      />,
      <GridActionsCellItem
        icon={<DeleteOutlineOutlinedIcon />}
        label="Delete"
        onClick={() => handleActionClick("delete", params)}
        sx={{
          display: role !== Role.Employee ? "flex" : "none",
        }}
        showInMenu
      />,
    ],
  };
};
