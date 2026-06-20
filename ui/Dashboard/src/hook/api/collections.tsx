import React from "react";
import { useQuery } from "react-query";
import { apiClient } from "./api-client";

const CollectionAPI = () => {
  const useListMetaDataByName = (collectionType: string) => {
    return useQuery<any, Error>([collectionType], async () => {
      if (collectionType) {
        const response = await apiClient.get(
          `metadatacollections/${collectionType}`
        );
        return response.data;
      }
    });
  };

  return React.useMemo(() => {
    return {
      useListMetaDataByName,
    };
  }, []);
};
export default CollectionAPI;
