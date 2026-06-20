import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { GridActionsCellItem, GridColDef } from "@mui/x-data-grid";
import React from "react";

export const Columns = (
  t,
  handleActionClick: (x: string, y: object) => void
): GridColDef[] => {
  return [
    {
      field: "id",
      headerName: t("meta_data_id"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "name",
      headerName: t("meta_data_name"),
      width: 140,
      editable: false,
      hideable: false,
    },
    {
      field: "collectionItems",
      headerName: t("meta_data_items"),
      width: 300,
      editable: false,
      valueGetter: (params: any) => {
        return params?.map((item: any) => item.value).join(", ");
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
