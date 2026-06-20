import React from "react";
import { useMutation, useQuery } from "react-query";
import { LEAVES_KEY } from "../../common/QueryKeys";
import { apiClient } from "../api-client";

interface LeaveFilterProps {
  employeeId?: string;
  limit?: number;
  offset?: number;
  status?: string;
  date?: any[];
  leaveTypeId?: string;
}

const UseLeaveApi = () => {
  const useListLeaves = ({
    employeeId,
    limit,
    offset,
    status = "",
    date,
    leaveTypeId = "",
  }: LeaveFilterProps) => {
    return useQuery<any, Error>(
      /* prettier-ignore */
      [LEAVES_KEY, employeeId, limit, offset, status, date, leaveTypeId],
      async () => {
        const response = await apiClient.get(
          `/employee/leave?employeeId=${employeeId}&status=${status}&dateFrom=${
            date?.[0] || ""
          }&dateTo=${
            date?.[1] || ""
          }&leaveType=${leaveTypeId}&limit=${limit}&offset=${offset}`
        );
        return response.data;
      }
    );
  };

  const useAddLeave = () => {
    return useMutation<any[], Error>(async (data) => {
      const response = await apiClient.post("/employee/leave", data);
      return response.data;
    });
  };

  const useUpdateLeave = () => {
    return useMutation<any[], Error>(async (data: any) => {
      const response = await apiClient.put(`/employee/leave/${data?.id}`, data);
      return response.data;
    });
  };

  const useDeleteLeave = () => {
    return useMutation<any[], Error>(async (leaveId) => {
      const response = await apiClient.delete(`/employee/leave/${leaveId}`);
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListLeaves,
      useAddLeave,
      useUpdateLeave,
      useDeleteLeave,
    };
  }, []);
};

export default UseLeaveApi;
