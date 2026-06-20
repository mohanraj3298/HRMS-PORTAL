import React from "react";
import { useTranslation } from "react-i18next";
import TableComponent from "./table";
import { LeaveTypes } from "./enums";

interface Props {
  employeeLeaveCounts?: any[];
}

const EmployeeLeaveDetails = ({ employeeLeaveCounts = [] }: Props) => {
  const { t } = useTranslation();

  const GetTotalCount = (key) =>
    employeeLeaveCounts?.find((x: any) => Object.keys(x)[0] == key)?.[key];

  const columns = [
    { id: "leaveType", label: t("leave_type") },
    { id: "allocated", label: t("total_allocated_leave") },
    { id: "taken", label: t("leave_taken") },
    { id: "balance", label: t("balance_leave") },
  ];

  const rows = employeeLeaveCounts?.map((x) => {
    const leaveType = Object.keys(x)[0];
    const { taken, allocatedLeaveDays, remaining }: any =
      GetTotalCount(leaveType);
    return {
      id: leaveType,
      leaveType: t(LeaveTypes[leaveType]),
      allocated: allocatedLeaveDays,
      taken: taken,
      balance: taken >= allocatedLeaveDays ? 0 : remaining,
    };
  });

  const sumOfTotal = (key) =>
    employeeLeaveCounts?.reduce(
      (acc, a) => acc + (Object.values(a)[0]?.[key] || 0),
      0
    );

  const total = {
    id: "total",
    leaveType: t("total"),
    allocated: sumOfTotal("allocatedLeaveDays"),
    taken: sumOfTotal("taken"),
    balance: sumOfTotal("remaining"),
  };

  return <TableComponent columns={columns} rows={[...rows, total]} />;
};

export default EmployeeLeaveDetails;
