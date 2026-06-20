import React from "react";
import { useMutation, useQuery } from "react-query";
import { PROJECTS_KEY } from "../../common/QueryKeys";
import { apiClient } from "../api-client";

const UseProjectsApi = () => {
  const useListAllProjects = () => {
    return useQuery<any[], Error>([PROJECTS_KEY], async () => {
      const response = await apiClient.get("/projects");
      return response.data;
    });
  };

  const useAddProject = () => {
    return useMutation<any[], Error>(async (data) => {
      const response = await apiClient.post("/projects", data);
      return response.data;
    });
  };

  const useUpdateProject = () => {
    return useMutation<any[], Error>(async (data: any) => {
      const response = await apiClient.put(
        `/projects/${data?.projectId}`,
        data
      );
      return response.data;
    });
  };

  const useDeleteProject = () => {
    return useMutation<any[], Error>(async (projectId) => {
      const response = await apiClient.delete(`/projects/${projectId}`);
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListAllProjects,
      useAddProject,
      useUpdateProject,
      useDeleteProject,
    };
  }, []);
};

export default UseProjectsApi;
