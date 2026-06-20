import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import SourceOutlinedIcon from "@mui/icons-material/SourceOutlined";
import { Box } from "@mui/material";
import { GridActionsCellItem, GridColDef } from "@mui/x-data-grid";
import React from "react";
import { VIEW_DATE_FORMAT } from "../../common/constant";
import { convertDateFormat } from "../../common/helpers";
import { taskIcons } from "../../components/constants";
import { TaskPriority } from "../../components/enum";

export const columns = (t): GridColDef[] => {
  return [
    {
      field: "projectId",
      headerName: t("project_id"),
      width: 170,
      editable: false,
      hideable: false,
    },
    {
      field: "projectName",
      headerName: t("project_name"),
      width: 170,
      editable: false,
      hideable: false,
    },
    {
      field: "taskId",
      headerName: t("task_id"),
      width: 130,
      editable: false,
      hideable: false,
    },
    {
      field: "name",
      headerName: t("task_name"),
      width: 170,
      editable: false,
      hideable: false,
    },
    {
      field: "sprintId",
      headerName: t("sprint_id"),
      width: 170,
      editable: false,
      hideable: false,
    },
    {
      field: "description",
      headerName: t("description"),
      width: 200,
      editable: false,
      hideable: true,
    },
    {
      field: "startDate",
      headerName: t("from_date"),
      width: 150,
      editable: false,
      hideable: false,
      valueGetter: (value) => new Date(value),
      valueFormatter: (value) => convertDateFormat(value, VIEW_DATE_FORMAT),
    },
    {
      field: "endDate",
      headerName: t("to_date"),
      width: 150,
      editable: false,
      hideable: false,
      valueGetter: (value) => new Date(value),
      valueFormatter: (value) => convertDateFormat(value, VIEW_DATE_FORMAT),
    },
    {
      field: "priority",
      headerName: t("task_priority"),
      width: 100,
      editable: false,
      hideable: false,
      renderCell: (params) => (
        <Box color={TaskPriority?.[params.value]} fontWeight={600}>
          {params.value}
        </Box>
      ),
    },
    {
      field: "status",
      headerName: t("status"),
      width: 100,
      editable: false,
      hideable: false,
      renderCell: (params) => getIconNode(params?.value) || "---",
    },
    {
      field: "employeeId",
      headerName: t("employee_id"),
      width: 130,
      editable: false,
      hideable: false,
    },
    {
      field: "assignedBy",
      headerName: t("task_assigned_by"),
      width: 150,
      editable: false,
      hideable: true,
    },
    {
      field: "completionDate",
      headerName: t("task_completion_date"),
      width: 150,
      editable: false,
      hideable: false,
      valueGetter: (value) => (value ? new Date(value) : ""),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : "",
    },
    {
      field: "notes",
      headerName: t("task_note"),
      width: 150,
      editable: false,
      hideable: true,
    },
    {
      field: "createdAt",
      headerName: t("created_at"),
      width: 150,
      editable: false,
      hideable: true,
      valueGetter: (value) => new Date(value),
      valueFormatter: (value) => convertDateFormat(value, VIEW_DATE_FORMAT),
    },
    {
      field: "updatedAt",
      headerName: t("updated_at"),
      width: 150,
      editable: false,
      hideable: true,
      valueGetter: (value) => new Date(value),
      valueFormatter: (value) => convertDateFormat(value, VIEW_DATE_FORMAT),
    },
  ];
};

export const actionColumn = (
  handleActionClick,
  role,
  isEmployeePresent,
  Role
) => {
  return {
    field: "actions",
    headerName: "Action",
    type: "actions",
    width: 150,
    editable: false,
    getActions: (params) => [
      <GridActionsCellItem
        icon={<SourceOutlinedIcon />}
        label="View"
        onClick={() => handleActionClick("view", params)}
        showInMenu
      />,
      <GridActionsCellItem
        icon={<AssignmentIndOutlinedIcon />}
        label="Assign"
        onClick={() => handleActionClick("assign", params)}
        sx={{
          display: role !== Role.Employee ? "flex" : "none",
        }}
        showInMenu
        disabled={params?.row?.status === "Done"}
      />,
      <GridActionsCellItem
        icon={<EditOutlinedIcon />}
        label="Edit"
        onClick={() => handleActionClick("edit", params)}
        showInMenu
        disabled={
          params?.row?.status === "Done" ||
          (role === Role.Employee && isEmployeePresent)
        }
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
  } as GridColDef;
};

export const getIconNode = (value) => {
  const { Icon, color } = taskIcons?.[value];
  return (
    <Icon
      color={color}
      titleAccess={value}
      sx={{ verticalAlign: "bottom", fontSize: "25px" }}
    />
  );
};
