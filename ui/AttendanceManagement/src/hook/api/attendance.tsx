import { apiClient } from "Dashboard/apiClient";
import React from "react";
import { useMutation, useQuery } from "react-query";
import { ATTENDANCE_KEY } from "../../common/QueryKeys";

interface ListProps {
  offset?: number;
  limit?: number;
  sorting?: any[];
  date?: any[];
  employeeId?: any;
  status?: any;
}

const AttendanceAPI = () => {
  const useListAllAttendance = ({
    offset = 0,
    limit = 0,
    sorting = [],
    employeeId = "",
    status = "",
    date = [],
  }: ListProps) => {
    return useQuery<any, Error>(
      [ATTENDANCE_KEY, offset, limit, sorting, employeeId, status, date],
      async () => {
        const response = await apiClient.get(
          `/attendance?employeeId=${employeeId}&status=${status}&dateFrom=${
            date?.[1] || ""
          }&dateTo=${date?.[0] || ""}&sortBy=${sorting[0] || ""}&sortOrder=${
            sorting[1] || ""
          }&limit=${limit}&offset=${offset}
         `
        );
        return response.data;
      }
    );
  };

  const useAddAttendance = () => {
    return useMutation<any, Error>(async (AttendanceData: any) => {
      const response = await apiClient.post("/attendance", AttendanceData);
      return response.data;
    });
  };

  const useEditAttendance = () => {
    return useMutation<any, Error>(async (data: any) => {
      const response = await apiClient.put(`/attendance/${data?.id}`, data);
      return response?.data;
    });
  };

  const useDeleteAttendance = (attendanceId: any) => {
    return useMutation<any, Error>([ATTENDANCE_KEY, attendanceId], async () => {
      if (attendanceId) {
        const response = await apiClient.get(`/attendance/${attendanceId}`);
        return response?.data;
      }
    });
  };

  return React.useMemo(() => {
    return {
      useListAllAttendance,
      useAddAttendance,
      useEditAttendance,
      useDeleteAttendance,
    };
  }, []);
};
export default AttendanceAPI;
