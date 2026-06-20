import React from "react";
import { useMutation, useQuery } from "react-query";
import { TASKS_KEY } from "../../common/QueryKeys";
import { apiClient } from "../api-client";

interface TaskFilterProps {
  employeeId?: string;
  projectId?: string;
  status?: string;
  limit?: number;
  offset?: number;
  sprintId?: string;
}

const UseTaskApi = () => {
  const useListAllTasks = ({
    employeeId,
    limit,
    offset,
    status = "",
    projectId = "",
    sprintId = "",
  }: TaskFilterProps) => {
    return useQuery<any, Error>(
      [TASKS_KEY, employeeId, limit, offset, status, projectId, sprintId],
      async () => {
        const response = await apiClient.get(
          `/project/tasks?employeeId=${employeeId}&status=${status}&projectId=${projectId}&limit=${limit}&offset=${offset}&sprintId=${sprintId}`
        );
        return response.data;
      }
    );
  };

  const useAddTask = () => {
    return useMutation<any[], Error>(async (data) => {
      const response = await apiClient.post("/project/tasks", data);
      return response.data;
    });
  };

  const useUpdateTask = () => {
    return useMutation<any[], Error>(async (data: any) => {
      const response = await apiClient.put(
        `/project/tasks/${data?.taskId}`,
        data
      );
      return response.data;
    });
  };

  const useDeleteTask = () => {
    return useMutation<any[], Error>(async (taskId) => {
      const response = await apiClient.delete(`/project/tasks/${taskId}`);
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListAllTasks,
      useAddTask,
      useUpdateTask,
      useDeleteTask,
    };
  }, []);
};

export default UseTaskApi;
