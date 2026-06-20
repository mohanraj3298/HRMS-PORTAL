import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { GridActionsCellItem, GridColDef } from "@mui/x-data-grid";
import React, { ReactElement } from "react";
import { VIEW_DATE_FORMAT } from "../../common/constant";
import { convertDateFormat } from "../../common/helpers";
import { generateSprint } from "../../components/constants";
import { calculateTotalDays } from "../Project/columns";

export const columns = (t, handleActionClick, role, Role): GridColDef[] => {
  return [
    {
      field: "projectId",
      headerName: t("project_id"),
      width: 170,
      editable: false,
      hideable: true,
    },
    {
      field: "sprintId",
      headerName: t("sprint_id"),
      width: 170,
      editable: false,
      hideable: false,
    },
    {
      field: "sprintName",
      headerName: t("sprint_name"),
      width: 170,
      editable: false,
      hideable: false,
      renderCell: (params: any) => {
        return params.row?.sprintId ? generateSprint(params.row?.sprintId) : "";
      },
    },
    {
      field: "startDate",
      headerName: t("from_date"),
      width: 150,
      editable: true,
      hideable: false,
      type: "date",
      valueGetter: (value) => (value ? new Date(value) : null),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : null,
    },
    {
      field: "endDate",
      headerName: t("to_date"),
      width: 150,
      type: "date",
      editable: true,
      hideable: false,
      valueGetter: (value) => (value ? new Date(value) : null),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : null,
    },
    {
      field: "status",
      headerName: t("status"),
      width: 140,
      editable: false,
      hideable: false,
    },
    {
      field: "totalDays",
      headerName: t("total_days"),
      width: 140,
      editable: false,
      hideable: false,
      renderCell: (params: any) => {
        return params.row?.startDate && params.row?.endDate
          ? calculateTotalDays(params.row?.startDate, params.row?.endDate)
          : null;
      },
    },
    {
      field: "daysCount",
      headerName: t("remaining_days"),
      width: 140,
      editable: false,
      hideable: false,
    },
    {
      field: "createdAt",
      headerName: t("created_at"),
      width: 150,
      editable: false,
      hideable: true,
      valueGetter: (value) => (value ? new Date(value) : null),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : null,
    },
    {
      field: "updatedAt",
      headerName: t("updated_at"),
      width: 150,
      editable: false,
      hideable: true,
      valueGetter: (value) => (value ? new Date(value) : null),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : null,
    },
    {
      field: "actions",
      headerName: "Action",
      type: "actions",
      width: 150,
      editable: false,
      getActions: (params) => {
        const { isNew } = params?.row || {};
        const actions: ReactElement[] = [];
        if (!isNew) {
          actions.push(
            <GridActionsCellItem
              icon={<EditOutlinedIcon />}
              label="Edit"
              onClick={() => handleActionClick("edit", params)}
            />
          );

          actions.push(
            <GridActionsCellItem
              icon={<DeleteOutlineOutlinedIcon />}
              label="Delete"
              onClick={() => handleActionClick("delete", params)}
              sx={{
                display: role !== Role.Employee ? "flex" : "none",
              }}
            />
          );
        }
        return actions;
      },
    },
  ];
};
