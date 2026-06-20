import React from "react";
import { useQuery } from "react-query";
import { apiClient } from "../api-client";

const UseEmployeeApi = () => {
  const useListAllEmployees = () => {
    return useQuery<any[], Error>(["employees"], async () => {
      const response = await apiClient.get("/employees");
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListAllEmployees,
    };
  }, []);
};

export default UseEmployeeApi;
