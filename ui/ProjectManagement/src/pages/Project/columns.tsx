import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ListAltIcon from "@mui/icons-material/ListAlt";
import SourceOutlinedIcon from "@mui/icons-material/SourceOutlined";
import { Accordion, AccordionSummary, Box } from "@mui/material";
import {
  GridActionsCellItem,
  GridColDef,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import React from "react";
import { VIEW_DATE_FORMAT, VIEW_DATE_TIME_FORMAT } from "../../common/constant";
import { convertDateFormat } from "../../common/helpers";
import { generateSprint } from "../../components/constants";
import { sprintHeaders } from "./constants";
import { ProjectStatus } from "./enum";

export const calculateTotalDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const differenceInTime = end.getTime() - start.getTime();
  const differenceInDays = differenceInTime / (1000 * 3600 * 24);
  return Math.round(differenceInDays);
};

export const renderConfigCell = (handleActionClick, params, selectedId) => {
  return (
    <div style={{ marginTop: 10 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: "20px",
          padding: "10px",
        }}
      >
        {params.field === "name" && (
          <Accordion
            className="sprint-expand"
            expanded={selectedId == params.id}
            onChange={() => handleActionClick("expand", params)}
            sx={{
              backgroundColor: "transparent",
              boxShadow: "none",
            }}
          >
            <AccordionSummary
              expandIcon={
                <ExpandMoreIcon
                  sx={{
                    transform:
                      selectedId == params.id
                        ? "rotate(180deg)"
                        : "rotate(270deg)",
                  }}
                />
              }
              aria-controls="panel1a-content"
            />
          </Accordion>
        )}
        {params.value}
      </div>
      {params.id === selectedId && params.row?.sprints.length > 0 && (
        <div style={{ paddingLeft: params.field === "name" ? "55px" : "0px" }}>
          <div
            style={{
              display: "flex",
              padding: "10px",
              marginTop: "5px",
              borderBottom: "1px solid lightgray",
              backgroundColor: "#f0f0f0",
              fontWeight: "600",
            }}
          >
            <div>{sprintHeaders[params.field]}</div>
          </div>
          {params.row?.sprints.map((sprint) => (
            <div
              key={sprint.sprintId}
              style={{
                display: "flex",
                alignItems: "start",
                justifyContent: "space-between",
                padding: "12px",
              }}
            >
              <div>
                {params.field === "name" && sprint.sprintId}
                {params.field === "status" && generateSprint(sprint.sprintId)}
                {params.field === "createdAt" &&
                  convertDateFormat(sprint.startDate, VIEW_DATE_FORMAT)}
                {params.field === "updatedAt" &&
                  convertDateFormat(sprint.endDate, VIEW_DATE_FORMAT)}
                {params.field === "totalDays" &&
                  calculateTotalDays(sprint.startDate, sprint.endDate)}
                {params.field === "daysCount" && sprint.daysCount}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const Columns = (handleActionClick, t, showId): GridColDef[] => {
  return [
    {
      field: "name",
      headerName: t("project_name"),
      width: 200,
      editable: false,
      hideable: false,
      renderCell: (params: GridRenderCellParams) =>
        renderConfigCell(handleActionClick, params, showId),
    },
    {
      field: "status",
      headerName: t("status"),
      width: 150,
      editable: false,
      hideable: false,
      renderCell: (params: GridRenderCellParams) =>
        renderConfigCell("", params, showId),
      valueGetter: (value: any) => (
        <Box
          sx={{
            color: ProjectStatus?.[value],
            fontWeight: 600,
          }}
        >
          {value || "On Track"}
        </Box>
      ),
    },
    {
      field: "createdAt",
      headerName: t("created_at"),
      width: 200,
      editable: false,
      hideable: false,
      renderCell: (params: GridRenderCellParams) =>
        renderConfigCell("", params, showId),
      valueGetter: (value) => {
        const date = new Date(value);
        return convertDateFormat(date, VIEW_DATE_TIME_FORMAT);
      },
    },
    {
      field: "updatedAt",
      headerName: t("updated_at"),
      width: 200,
      editable: false,
      hideable: false,
      renderCell: (params: GridRenderCellParams) =>
        renderConfigCell("", params, showId),
      valueGetter: (value) => {
        const date = new Date(value);
        return convertDateFormat(date, VIEW_DATE_TIME_FORMAT);
      },
    },
  ];
};

export const actionColumn = (handleActionClick, role, Role, showId) => {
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
        icon={<EditOutlinedIcon />}
        label="Edit"
        onClick={() => handleActionClick("edit", params)}
        sx={{
          display: role !== Role.Employee ? "flex" : "none",
        }}
        showInMenu
        disabled={params?.row?.status === "Completed"}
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
      <GridActionsCellItem
        icon={<ListAltIcon />}
        label="Sprints"
        onClick={() => handleActionClick("sprints", params)}
        sx={{
          display: role !== Role.Employee ? "flex" : "none",
        }}
        showInMenu
      />,
    ],
  } as GridColDef;
};
