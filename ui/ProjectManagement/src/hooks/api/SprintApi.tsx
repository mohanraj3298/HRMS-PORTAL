import React from "react";
import { useMutation, useQuery } from "react-query";
import { SPRINTS_KEY } from "../../common/QueryKeys";
import { apiClient } from "../api-client";

const UseSprintApi = () => {
  const useListAllSprints = () => {
    return useQuery<any[], Error>([SPRINTS_KEY], async () => {
      const response = await apiClient.get("/sprints");
      return response.data;
    });
  };
  const useAddSprint = () => {
    return useMutation<any[], Error>(async (data) => {
      const response = await apiClient.post("/sprints", data);
      return response.data;
    });
  };
  const useUpdateSprint = () => {
    return useMutation<any[], Error>(async (data: any) => {
      const response = await apiClient.put(`/sprints/${data.sprintId}`, data);
      return response.data;
    });
  };
  const useDeleteSprint = () => {
    return useMutation<any[], Error>(async (sprintId: any) => {
      const response = await apiClient.delete(`/sprints/${sprintId}`);
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListAllSprints,
      useAddSprint,
      useUpdateSprint,
      useDeleteSprint,
    };
  }, []);
};

export default UseSprintApi;
