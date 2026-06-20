import { apiClient } from "Dashboard/apiClient";
import React from "react";
import { useQuery } from "react-query";
import { LEAVE_KEY, LEAVE_TYPE_KEY } from "../../common/QueryKeys";

const UseLeaveApi = () => {
  const useListAllLeave = () => {
    return useQuery<any, Error>([LEAVE_KEY], async () => {
      const response = await apiClient.get("employee/leave");
      return response?.data;
    });
  };

  const useListLeave = (leaveId: number) => {
    return useQuery<any, Error>([LEAVE_KEY, leaveId], async () => {
      if (leaveId) {
        const response = await apiClient.get(`employee/leave/${leaveId}`);
        return response?.data;
      }
    });
  };

  const useListLeaveByEmpId = (empId: number) => {
    return useQuery<any, Error>([LEAVE_KEY, empId], async () => {
      if (empId) {
        const response = await apiClient.get(
          `employee/leave/employeeId/${empId}`
        );
        return response?.data;
      }
    });
  };

  const useListAllLeaveType = () => {
    return useQuery<any, Error>([LEAVE_TYPE_KEY], async () => {
      const response = await apiClient.get("leave/types");
      return response?.data;
    });
  };

  const useListLeaveById = (leaveTypeId: number) => {
    return useQuery<any, Error>([LEAVE_TYPE_KEY, leaveTypeId], async () => {
      if (leaveTypeId) {
        const response = await apiClient.get(`leave/types/${leaveTypeId}`);
        return response?.data;
      }
    });
  };

  return React.useMemo(() => {
    return {
      useListAllLeave,
      useListLeave,
      useListAllLeaveType,
      useListLeaveById,
      useListLeaveByEmpId,
    };
  }, []);
};

export default UseLeaveApi;
