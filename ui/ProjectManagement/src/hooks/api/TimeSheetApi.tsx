import React from "react";
import { useMutation, useQuery } from "react-query";
import { TIME_SHEET_KEY } from "../../common/QueryKeys";
import { apiClient } from "../api-client";

interface TimeSheetProps {
  date: any[];
}

const UseTimeSheetApi = () => {
  const useListAllTimeSheets = ({ date }: TimeSheetProps) => {
    return useQuery<any[], Error>([TIME_SHEET_KEY, date], async () => {
      const response = await apiClient.get(`/timesheets?date=${date || ""}`);
      return response.data;
    });
  };

  const useAddTimeSheet = () => {
    return useMutation<any[], Error>(async (data) => {
      const response = await apiClient.post("/timesheets", data);
      return response.data;
    });
  };

  const useUpdateTimeSheet = () => {
    return useMutation<any[], Error>(async (data: any) => {
      const response = await apiClient.put(
        `/timesheets/${data?.timeSheetId}`,
        data
      );
      return response.data;
    });
  };

  const useDeleteTimeSheet = () => {
    return useMutation<any[], Error>(async (timeSheetId: any) => {
      const response = await apiClient.delete(`/timesheets/${timeSheetId}`);
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListAllTimeSheets,
      useAddTimeSheet,
      useUpdateTimeSheet,
      useDeleteTimeSheet,
    };
  }, []);
};

export default UseTimeSheetApi;
