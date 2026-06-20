import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { GridActionsCellItem, GridColDef } from "@mui/x-data-grid";
import React from "react";
import { convertToDateFormat } from "../../common/helper";

export const Columns = (
  t,
  handleActionClick: (x: string, y: object) => void
): GridColDef[] => {
  return [
    {
      field: "employeeId",
      headerName: t("employee_id"),
      width: 140,
      editable: false,
      hideable: true,
      renderCell: (params) => {
        return params.row?.employeeId;
      },
    },
    {
      field: "Employee",
      headerName: t("employee_name"),
      width: 120,
      editable: false,
      renderCell: (params) => {
        const { firstName, lastName } = params?.row?.Employee;
        return `${firstName} ${lastName}`;
      },
    },
    {
      field: "status",
      headerName: t("status"),
      width: 120,
      editable: false,
    },

    {
      field: "type",
      headerName: t("type"),
      width: 120,
      editable: false,
    },
    {
      field: "date",
      headerName: t("date"),
      editable: false,
      width: 140,
      valueGetter: (params: any) => {
        return convertToDateFormat(params);
      },
    },
    {
      field: "actions",
      type: "actions",
      width: 300,
      editable: false,
      getActions: (params) => {
        return [
          <GridActionsCellItem
            icon={<EditIcon />}
            label="Edit"
            onClick={() => handleActionClick("edit", params)}
            showInMenu
          />,
          <GridActionsCellItem
            icon={<DeleteIcon />}
            label="Delete"
            onClick={() => handleActionClick("delete", params)}
            showInMenu
          />,
        ];
      },
    },
  ];
};
