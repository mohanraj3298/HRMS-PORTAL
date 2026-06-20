import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { GridActionsCellItem, GridColDef } from "@mui/x-data-grid";
import React from "react";
import { convertToDateFormat } from "../../common/helper";
import ToggleSwitch from "../../components/common/Switch/switch";

export const Columns = (
  t,
  handleActionClick: (x: string, y: object) => void
): GridColDef[] => {
  return [
    {
      field: "isActive",
      headerName: t("employee_modify_iD"),
      editable: false,
      width: 120,
      renderCell: (params: any) => {
        return (
          <>
            <ToggleSwitch
              isActive={params.row?.isActive}
              onToggle={() => console.log("toggleIsActive", params)}
            />
          </>
        );
      },
    },
    {
      field: "empId",
      headerName: t("employee_emp_id"),
      width: 140,
      editable: false,
      renderCell: (params) => {
        return params.row?.empId;
      },
    },
    {
      field: "firstName",
      headerName: t("employee_first_name"),
      width: 120,
      editable: false,
    },
    {
      field: "lastName",
      headerName: t("employee_last_name"),
      width: 120,
      editable: false,
    },
    {
      field: "gender",
      headerName: t("employee_gender"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "dob",
      headerName: t("employee_date_of_birth"),
      editable: false,
      width: 140,
      valueGetter: (params: any) => {
        return convertToDateFormat(params);
      },
    },
    {
      field: "age",
      headerName: t("employee_age"),
      editable: false,
      width: 80,
    },
    {
      field: "contactNumber",
      headerName: t("employee_contact_number"),
      editable: false,
      width: 100,
    },
    {
      field: "emailId",
      headerName: t("employee_email_id"),
      editable: false,
      width: 180,
    },
    {
      field: "bloodGroup",
      headerName: t("employee_blood_group"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "aadhaarNumber",
      headerName: t("employee_aadhaar_number"),
      editable: false,
      width: 100,
    },
    {
      field: "panNumber",
      headerName: t("employee_pan_number"),
      editable: false,
      width: 100,
    },
    {
      field: "fatherName",
      headerName: t("employee_father_name"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "motherName",
      headerName: t("employee_mother_name"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "fatherContactNumber",
      headerName: t("employee_father_contact_number"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "motherContactNumber",
      headerName: t("employee_mother_contact_number"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "religion",
      headerName: t("employee_religion"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "community",
      headerName: t("employee_community"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "motherTongue",
      headerName: t("employee_mother_tongue"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "maritalStatus",
      headerName: t("employee_marital_status"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "employmentType",
      headerName: t("employee_employment_type"),
      editable: false,
      width: 160,
    },
    {
      field: "dateOfJoining",
      headerName: t("employee_date_of_joining"),
      width: 120,
      editable: false,
      hideable: true,
      valueGetter: (params: any) => {
        return convertToDateFormat(params);
      },
    },
    {
      field: "designation",
      headerName: t("employee_designation"),
      editable: false,
      width: 120,
    },
    {
      field: "department",
      headerName: t("employee_department"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "addressLine1",
      headerName: t("employee_address_line_1"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "addressLine2",
      headerName: t("employee_address_line_2"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "city",
      headerName: t("employee_city"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "pincode",
      headerName: t("employee_pincode"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "bankAccountNumber",
      headerName: t("employee_bank_account_number"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "bankAccountHolderName",
      headerName: t("employee_bank_account_holder_name"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "bankAccountIFSCCode",
      headerName: t("employee_bank_account_ifsc_code"),
      width: 120,
      editable: false,
      hideable: true,
    },
    {
      field: "createdAt",
      headerName: t("created_at"),
      width: 120,
      editable: false,
      hideable: true,
      valueGetter: (params: any) => {
        return convertToDateFormat(params);
      },
    },
    {
      field: "updatedAt",
      headerName: t("updated_at"),
      width: 120,
      editable: false,
      hideable: true,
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
