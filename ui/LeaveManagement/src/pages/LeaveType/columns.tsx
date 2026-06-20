import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { GridActionsCellItem, GridColDef } from "@mui/x-data-grid";
import React from "react";
import { LeaveTypes } from "./enums";

export const columns = (t): GridColDef[] => {
  return [
    {
      field: "leaveType",
      headerName: t("leave_type"),
      width: 150,
      editable: false,
      hideable: false,
      valueGetter: (value) => `${LeaveTypes?.[value]} (${value})` || "",
    },
    {
      field: "leaveDaysCount",
      headerName: t("leave_type_leave_days"),
      width: 150,
      editable: false,
      hideable: false,
    },
  ];
};

export const actionColumn = (handleActionClick, role, Role) => {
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
