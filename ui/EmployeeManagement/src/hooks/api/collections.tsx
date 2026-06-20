import { apiClient } from "Dashboard/apiClient";
import React from "react";
import { useMutation, useQuery } from "react-query";
import { METADATA_KEY } from "../../common/QueryKeys";

const CollectionAPI = () => {
  const useListMetaData = () => {
    return useQuery<any, Error>([METADATA_KEY], async () => {
      const response = await apiClient.get("/metadatacollections");
      return response.data;
    });
  };

  const useAddMetaData = () => {
    return useMutation<any[], Error>(async (data) => {
      const response = await apiClient.post("/metadatacollections", data);
      return response.data;
    });
  };

  const useEditMetaData = () => {
    return useMutation<any[], Error>(async (data: any) => {
      const response = await apiClient.put(
        `/metadatacollections/${data?.name}`,
        data
      );
      return response.data;
    });
  };

  const useDeleteMetaData = () => {
    return useMutation<any[], Error>(async (collectionName) => {
      const response = await apiClient.delete(
        `/metadatacollections/${collectionName}`
      );
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListMetaData,
      useAddMetaData,
      useEditMetaData,
      useDeleteMetaData,
    };
  }, []);
};
export default CollectionAPI;
