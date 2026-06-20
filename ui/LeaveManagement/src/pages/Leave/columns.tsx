import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { GridActionsCellItem, GridColDef } from "@mui/x-data-grid";
import React from "react";
import { VIEW_DATE_FORMAT } from "../../common/constant";
import { convertDateFormat } from "../../common/helpers";
import { LeaveTypes } from "../LeaveType/enums";
import { leaveStatusIcons } from "../../components/constants";
import { LeaveStatusColor } from "../../components/enum";

export const columns = (leavetypes, t): GridColDef[] => {
  return [
    {
      field: "employeeId",
      headerName: t("employee_id"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "Employee",
      headerName: t("employee_name"),
      width: 150,
      editable: false,
      hideable: false,
      renderCell: (params) => {
        return `${params?.row?.Employee?.firstName} ${params?.row?.Employee?.lastName}`;
      },
    },
    {
      field: "reason",
      headerName: t("leave_reason"),
      width: 200,
      editable: false,
      hideable: false,
    },
    {
      field: "dateFrom",
      headerName: t("from_date"),
      width: 130,
      editable: false,
      hideable: false,
      valueGetter: (value) => (value ? new Date(value) : ""),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : "",
    },
    {
      field: "dateTo",
      headerName: t("to_date"),
      width: 130,
      editable: false,
      hideable: false,
      valueGetter: (value) => (value ? new Date(value) : ""),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : "",
    },
    {
      field: "status",
      headerName: t("status"),
      width: 100,
      editable: false,
      hideable: false,
      renderCell: (params) => {
        const StatusIcon = leaveStatusIcons?.[params?.value];
        return (
          StatusIcon && (
            <StatusIcon
              titleAccess={params?.value}
              sx={{
                color: LeaveStatusColor?.[params?.value],
                verticalAlign: "bottom",
                fontSize: "25px",
              }}
            />
          )
        );
      },
    },
    {
      field: "leaveTypeId",
      headerName: t("leave_type"),
      width: 130,
      editable: false,
      hideable: false,
      renderCell: ({ row: { leaveTypeId } }) => {
        const leaveType = leavetypes?.find(
          ({ id }) => id === leaveTypeId
        )?.leaveType;
        return `${LeaveTypes[leaveType]} (${leaveType})`;
      },
    },
    {
      field: "remainingOfLeaveDays",
      headerName: t("leave_remaining_of_leaveDays"),
      width: 200,
      editable: false,
      hideable: false,
      valueGetter: (value) => (value >= 0 ? value : ""),
    },
    {
      field: "lossOfPay",
      headerName: "LOP",
      width: 90,
      editable: false,
      hideable: false,
      renderCell: ({ row: { remainingOfLeaveDays } }) =>
        remainingOfLeaveDays >= 0 ? "" : Math.abs(remainingOfLeaveDays),
    },
    {
      field: "additionalComment",
      headerName: t("leave_additional_comment"),
      width: 200,
      editable: false,
      hideable: true,
    },
    {
      field: "createdAt",
      headerName: t("created_at"),
      width: 180,
      editable: false,
      hideable: true,
      valueGetter: (value) => (value ? new Date(value) : ""),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : "",
    },
    {
      field: "updatedAt",
      headerName: t("updated_at"),
      width: 180,
      editable: false,
      hideable: true,
      valueGetter: (value) => (value ? new Date(value) : ""),
      valueFormatter: (value) =>
        value ? convertDateFormat(value, VIEW_DATE_FORMAT) : "",
    },
  ];
};

export const actionColumn = (handleActionClick, role, Role) => {
  return {
    field: "actions",
    headerName: "Action",
    type: "actions",
    width: 170,
    editable: false,
    getActions: (params) => [
      <GridActionsCellItem
        icon={<EditOutlinedIcon />}
        label="Edit"
        onClick={() => handleActionClick("edit", params)}
        showInMenu
        disabled={params?.row?.status !== "Pending"}
      />,
      <GridActionsCellItem
        icon={<DeleteOutlineOutlinedIcon />}
        label="Delete"
        onClick={() => handleActionClick("delete", params)}
        sx={{
          display: role === Role.Employee ? "flex" : "none",
        }}
        showInMenu
        disabled={params?.row?.status !== "Pending"}
      />,
    ],
  };
};
