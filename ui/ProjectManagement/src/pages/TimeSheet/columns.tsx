import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SourceOutlinedIcon from "@mui/icons-material/SourceOutlined";
import { Box } from "@mui/material";
import { GridActionsCellItem, GridColDef } from "@mui/x-data-grid";
import dayjs from "dayjs";
import React from "react";
import { VIEW_DATE_FORMAT } from "../../common/constant";
import { convertDateFormat } from "../../common/helpers";
import {
  daysOfWeek,
  formatHours,
  getBgColor,
  getWeekDatesFromDate,
} from "./constants";

const renderConfigCell = (fieldValue, bgColor) => {
  return (
    <Box
      sx={{
        backgroundColor: bgColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        width: "100%",
      }}
    >
      {formatHours(fieldValue)}
    </Box>
  );
};

export const getDayOfWeekColumns = (t) => {
  return daysOfWeek.map((day, index) => ({
    field: day,
    headerName: t(day),
    width: 80,
    hideable: false,
    editable: false,
    renderCell: (params) => {
      const currentWeekDates = getWeekDatesFromDate(
        dayjs(params.row.createdAt).toDate()
      );
      const date = currentWeekDates[index];
      const fieldValue = params?.row[day];
      const bgColor = getBgColor(fieldValue, date, params?.row?.["holidays"]);
      return renderConfigCell(fieldValue, bgColor);
    },
  }));
};

export const Columns = (
  t,
  handleActionClick: (x: string, y: object) => void,
  role,
  Role
): GridColDef[] => {
  return [
    {
      field: "timeSheetId",
      headerName: t("timeSheet_id"),
      width: 150,
      hideable: true,
      editable: false,
    },
    {
      field: "taskId",
      headerName: t("task_id"),
      width: 130,
      editable: false,
      hideable: false,
    },
    {
      field: "employeeId",
      headerName: t("employee_id"),
      width: 130,
      editable: false,
      hideable: true,
    },
    {
      field: "Employee",
      headerName: t("employee_name"),
      width: 150,
      editable: false,
      renderCell: (params) => {
        const { firstName, lastName } = params?.row?.Employee || {};
        return `${firstName} ${lastName}`;
      },
    },
    {
      field: "notes",
      headerName: t("description"),
      width: 170,
      editable: false,
      hideable: false,
    },
    {
      field: "status",
      headerName: t("status"),
      width: 90,
      editable: false,
      hideable: false,
    },
    ...getDayOfWeekColumns(t),
    {
      field: "createdAt",
      headerName: t("created_at"),
      width: 150,
      editable: false,
      hideable: true,
      valueGetter: (value: any) => (value ? new Date(value) : ""),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : "",
    },
    {
      field: "updatedAt",
      headerName: t("updated_at"),
      width: 150,
      editable: false,
      hideable: true,
      valueGetter: (value: any) => (value ? new Date(value) : ""),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : "",
    },
    {
      field: "actions",
      type: "actions",
      width: 150,
      editable: false,
      getActions: (params) => {
        return [
          <GridActionsCellItem
            icon={<EditIcon />}
            label="Edit"
            onClick={() => handleActionClick("edit", params)}
            sx={{ display: role === Role.Employee ? "flex" : "none" }}
            showInMenu
          />,
          <GridActionsCellItem
            icon={<SourceOutlinedIcon />}
            label="View"
            onClick={() => handleActionClick("view", params)}
            showInMenu
            // disabled={params?.row?.status === "Close"}
          />,
          <GridActionsCellItem
            icon={<DeleteIcon />}
            label="Delete"
            onClick={() => handleActionClick("delete", params)}
            sx={{ display: role === Role.Employee ? "flex" : "none" }}
            showInMenu
          />,
        ];
      },
    },
  ];
};
