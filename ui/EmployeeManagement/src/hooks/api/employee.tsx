import { apiClient } from "Dashboard/apiClient";
import React from "react";
import { useMutation, useQuery } from "react-query";
import { EMPLOYEES_KEY } from "../../common/QueryKeys";

interface ListProps {
  offset?: number;
  limit?: number;
  sorting?: any;
}

const UseEmployeeApi = () => {
  const useListAllEmployee = ({ offset, limit, sorting }: ListProps) => {
    return useQuery<any[], Error>(
      [EMPLOYEES_KEY, offset, limit, sorting],
      async () => {
        const response = await apiClient.get(
          `/employees?sortBy=${sorting[0]}&sortOrder=${sorting[1]}&offset=${offset}&limit=${limit}`
        );
        return response?.data;
      }
    );
  };

  const useListEmployee = (empId: any) => {
    return useQuery<any[], Error>([EMPLOYEES_KEY, empId], async () => {
      if (empId) {
        const response = await apiClient.get(`employees/${empId}`);
        return response?.data;
      }
    });
  };

  const useAddEmployee = () => {
    return useMutation<any, Error>(async (employeeData: any) => {
      const response = await apiClient.post("/employees", employeeData);
      return response.data;
    });
  };

  const useEditEmployee = () => {
    return useMutation<any, Error>(async (data: any) => {
      const response = await apiClient.put(`/employees/${data?.empId}`, data);
      return response?.data;
    });
  };

  const useDeleteEmployee = (empId: any) => {
    return useMutation<any, Error>([EMPLOYEES_KEY, empId], async () => {
      if (empId) {
        const response = await apiClient.get(`employees/${empId}`);
        return response?.data;
      }
    });
  };

  const useListEmployeeByEmailId = (emailId: any) => {
    return useQuery<any[], Error>([EMPLOYEES_KEY, emailId], async () => {
      if (emailId) {
        const response = await apiClient.get(`employees/email/${emailId}`);
        return response?.data;
      }
    });
  };

  return React.useMemo(() => {
    return {
      useListAllEmployee,
      useListEmployee,
      useAddEmployee,
      useEditEmployee,
      useDeleteEmployee,
      useListEmployeeByEmailId,
    };
  }, []);
};

export default UseEmployeeApi;
