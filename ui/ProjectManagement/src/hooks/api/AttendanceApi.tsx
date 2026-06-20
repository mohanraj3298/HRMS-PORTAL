import React from "react";
import { useQuery } from "react-query";
import { apiClient } from "../api-client";

const UseAttendanceApi = () => {
  const useListAllAttendance = (employeeId) => {
    return useQuery<any[], Error>(["attendances"], async () => {
      const response = await apiClient.get(
        `/attendance?employeeId=${employeeId}`
      );
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListAllAttendance,
    };
  }, []);
};

export default UseAttendanceApi;
