import React from "react";
import { useMutation } from "react-query";
import { apiClient } from "../api-client";


const DocumentAPI = () => {
  const useUploadDocument = () => {
    return useMutation<any, Error>(
      async (reqFileData: FormData | any) => {
        const response = await apiClient.post(
          "/document/upload",
          reqFileData
        );
        return response.data;
      }
    );
  };

  const useDownloadDocument = () => {
    return useMutation<any, Error>(
      async (fileName: any) => {
        const response = await apiClient.get(
          `/document/download/${fileName}`
        );
        return response.data;
      }
    );
  };


  return React.useMemo(() => {
    return {
      useUploadDocument,
      useDownloadDocument
    };
  }, []);
};
export default DocumentAPI;
