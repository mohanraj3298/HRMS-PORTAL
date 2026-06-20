import React from "react";
import { apiClient } from "../api-client";
import { useMutation, useQuery } from "react-query";
import { HOLIDAYS_KEY } from "../../common/QueryKeys";

const UseHolidayApi = () => {
  const useListHolidays = () => {
    return useQuery<any[], Error>([HOLIDAYS_KEY], async () => {
      const response = await apiClient.get("/holidays");
      return response?.data;
    });
  };

  const useAddHoliday = () => {
    return useMutation<any[], Error>(async (data) => {
      const response = await apiClient.post("/holidays", data);
      return response.data;
    });
  };

  const useUpdateHoliday = () => {
    return useMutation<any[], Error>(async (data: any) => {
      const response = await apiClient.put(`/holidays/${data?.id}`, data);
      return response.data;
    });
  };

  const useDeleteHoliday = () => {
    return useMutation<any[], Error>(async (holidayId) => {
      const response = await apiClient.delete(`/holidays/${holidayId}`);
      return response.data;
    });
  };

  return React.useMemo(() => {
    return {
      useListHolidays,
      useAddHoliday,
      useUpdateHoliday,
      useDeleteHoliday,
    };
  }, []);
};

export default UseHolidayApi;
