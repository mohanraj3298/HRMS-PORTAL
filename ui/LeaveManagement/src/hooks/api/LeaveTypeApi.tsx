import React from "react";
import { useMutation, useQuery } from "react-query";
import { LEAVE_TYPES } from "../../common/QueryKeys";
import { apiClient } from "../api-client";

const UseLeaveTypeApi = () => {
  const useListLeaveTypes = () => {
    return useQuery([LEAVE_TYPES], async () => {
      const response = await apiClient.get("/leave/types");
      return response.data;
    });
  };

  const useAddLeaveType = () => {
    return useMutation<any[], Error>(async (data) => {
      const response = await apiClient.post("/leave/types", data);
      return response.data;
    });
  };

  const useUpdateLeaveType = () => {
    return useMutation<any[], Error>(async (data: any) => {
      const response = await apiClient.put(`/leave/types/${data?.id}`, data);
      return response.data;
    });
  };

  const useDeleteLeaveType = () => {
    return useMutation<any[], Error>(async (leaveTypeId) => {
      const response = await apiClient.delete(`/leave/types/${leaveTypeId}`);
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListLeaveTypes,
      useAddLeaveType,
      useUpdateLeaveType,
      useDeleteLeaveType,
    };
  }, []);
};

export default UseLeaveTypeApi;
