import { LoadingButton } from "@mui/lab";
import {
  Box,
  Checkbox,
  FormControlLabel,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Role } from "Dashboard/enums";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { ATTENDANCE_KEY } from "../../common/QueryKeys";
import AttendanceAPI from "../../hook/api/attendance";
import {
  Heading,
  MainTable,
  StatusTextStyle,
  TableBodyCell,
  TableHeadCell,
} from "./style";

interface Props {
  role?: any;
  attendanceData?: any[];
  empId?: number;
}

const EmployeeAttendance = ({ role, attendanceData = [], empId }: Props) => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const currentDate = new Date();
  const formattedCurrentDate = currentDate.toISOString().split("T")[0];
  const { useAddAttendance } = AttendanceAPI();
  const {
    mutate: mutateAdd,
    isLoading: addIsLoading,
    isSuccess,
  } = useAddAttendance();
  const [workingDays, setWorkingDays] = useState<any[]>([]);
  const allAttendanceData = React.useMemo(
    () => attendanceData,
    [attendanceData]
  );

  const currentDateStatus = workingDays.find(
    (attendance: any) => attendance.date === formattedCurrentDate
  )?.status;

  const checkboxEnabled = workingDays.find(
    (day: any) => day.date === formattedCurrentDate
  )?.isChecked;

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: [ATTENDANCE_KEY] });
  }, [isSuccess]);

  useEffect(() => {
    if (role !== Role.Admin) {
      const WeekDates = Array.from({ length: 5 }, (_, index) => {
        const date = dayjs()
          .startOf("week")
          .add(1 + index, "day")
          .format("YYYY-MM-DD");

        const attendanceForDate = allAttendanceData.find(
          (attendance: any) => attendance.date === date
        );

        return {
          date,
          isChecked: attendanceForDate?.status === "Present",
          status: attendanceForDate?.status || "",
        };
      });

      setWorkingDays(WeekDates);
    }
  }, [role, allAttendanceData, isSuccess]);

  const handleCheckboxChange = (
    date: any,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setWorkingDays((prevWorkingDays) => {
      return prevWorkingDays?.map((WorkingDay) => {
        if (WorkingDay.date === date.date) {
          return {
            ...WorkingDay,
            isChecked: event.target.checked,
          };
        }
        return WorkingDay;
      });
    });
  };

  const onSubmit = () => {
    const employeeAttendanceData: any = {
      employeeId: empId,
      date: formattedCurrentDate,
      type: "Regular",
      status: "Present",
    };
    mutateAdd(employeeAttendanceData);
  };

  return (
    <Box
      sx={{
        textAlign: "center",
        margin: "20px",
      }}
    >
      <Typography sx={Heading}>{t("attendance_details")}</Typography>
      <Table sx={MainTable}>
        <TableHead sx={{ backgroundColor: "#dbe7f9" }}>
          <TableRow>
            <TableCell
              style={{
                borderRight: "1px solid #ccc",
              }}
              sx={TableHeadCell}
            >
              {t("dates")}
            </TableCell>
            <TableCell sx={TableHeadCell}>{t("status")}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {workingDays?.map((date) => {
            return (
              <TableRow key={date.date}>
                <TableCell sx={TableBodyCell}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="date"
                        checked={date.isChecked}
                        onChange={(e) => handleCheckboxChange(date, e)}
                        disabled={
                          currentDate.getDate() !==
                            new Date(date.date).getDate() ||
                          Boolean(currentDateStatus) ||
                          isSuccess
                        }
                      />
                    }
                    label={dayjs(date.date).format("DD-MM-YYYY")}
                  />
                </TableCell>
                <TableCell sx={TableBodyCell}>{date.status}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <Box sx={{ marginTop: "20px" }}>
        {Boolean(currentDateStatus) || isSuccess ? (
          <Typography sx={StatusTextStyle}>
            {`${t("you_are")} ${currentDateStatus?.toLowerCase()} ${t(
              "today"
            )}`}
          </Typography>
        ) : (
          <LoadingButton
            type="submit"
            variant="contained"
            color="success"
            disableElevation
            disabled={!checkboxEnabled}
            loading={addIsLoading}
            onClick={onSubmit}
          >
            {t("present_button")}
          </LoadingButton>
        )}
      </Box>
    </Box>
  );
};

export default EmployeeAttendance;
