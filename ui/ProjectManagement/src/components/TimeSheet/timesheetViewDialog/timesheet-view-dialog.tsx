import { yupResolver } from "@hookform/resolvers/yup";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { LoadingButton } from "@mui/lab";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import FormFields from "Dashboard/formFields";
import dayjs from "dayjs";
import React from "react";
import { useForm, useFormState } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { TIME_SHEET_KEY } from "../../../common/QueryKeys";
import UseTimeSheetApi from "../../../hooks/api/TimeSheetApi";
import {
  formatHours,
  getBgColor,
  getShortDayName,
  getWeekDatesFromDate,
  tableColumns,
} from "../../../pages/TimeSheet/constants";
import { maximizeButton, timeSheetCommentsBoxStyle } from "../../style";
import { defaultValues, fieldSchema, FormValues } from "./form-data";
import { ValidationSchema } from "./validation-schema";

interface Props {
  openState: [any, React.Dispatch<React.SetStateAction<any>>];
}

const TimeSheetDialog = ({ openState }: Props) => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [onOpen, setOnOpen] = openState;
  const { row, open } = onOpen;
  const { useUpdateTimeSheet } = UseTimeSheetApi();
  const { mutate: mutateUpdateTimeSheet, isLoading: updateIsLoading } =
    useUpdateTimeSheet();
  const [isRejected, setIsRejected] = React.useState(false);
  const timeSheetForm = useForm<FormValues>({
    defaultValues,
    resolver: yupResolver(ValidationSchema(t)),
    mode: "all",
    shouldFocusError: true,
  });

  const handleClose = () => {
    setOnOpen((prevState) => ({ ...prevState, open: false, action: "" }));
  };

  const { isDirty, isValid, errors } = useFormState({
    control: timeSheetForm.control,
  });

  const updatingFormState = {
    ...timeSheetForm,
    formState: { ...timeSheetForm.formState, errors },
  };

  const getColoredTableCell = (day, fieldValue) => {
    const currentWeekDates = getWeekDatesFromDate(
      dayjs(row.createdAt).toDate()
    );
    const date = currentWeekDates[day];
    const bgColor = getBgColor(fieldValue, date, row?.holidays);

    return bgColor;
  };

  const callback = () => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [TIME_SHEET_KEY] });
    },
    onError: (errorResponse) => {
      console.log("errorResponse", errorResponse);
    },
  });

  const handleApproveAction = () => {
    const data: any = {
      timeSheetId: row.timeSheetId,
      status: "Close",
    };
    mutateUpdateTimeSheet(data, callback());
    handleClose();
    updatingFormState.reset();
  };

  const onSubmit = (data) => {
    const updateStatus: any = {
      timeSheetId: row.timeSheetId,
      comments: data.comments,
      status: "Rejected",
    };
    mutateUpdateTimeSheet(updateStatus, callback());
    handleClose();
    updatingFormState.reset();
  };

  return (
    <Box>
      <Dialog open={open} maxWidth="lg" onClose={handleClose}>
        <Box>
          <DialogTitle
            sx={{ display: "flex", justifyContent: "space-between" }}
          >
            <Box color="#73c044">
              {`${row?.Employee?.firstName} ${row?.Employee?.lastName}'s ${t(
                "timeSheet"
              )}`}
            </Box>
            <IconButton size="large" sx={maximizeButton} onClick={handleClose}>
              <HighlightOffIcon />
            </IconButton>
          </DialogTitle>
        </Box>
        <DialogContent>
          <Box padding={2} border={1} borderRadius={2} borderColor="grey.300">
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    {tableColumns.map((day) => (
                      <TableCell key={day}>{getShortDayName(day)}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>{row?.taskId}</TableCell>
                    <TableCell>{row?.employeeId}</TableCell>
                    <TableCell>{`${row?.Employee?.firstName} ${row?.Employee?.lastName}`}</TableCell>
                    <TableCell>{row?.notes}</TableCell>
                    {tableColumns.slice(4).map((day, index) => (
                      <TableCell
                        key={day}
                        sx={{
                          textAlign: "center",
                          verticalAlign: "middle",
                        }}
                      >
                        <Box
                          sx={{
                            backgroundColor: getColoredTableCell(
                              index,
                              row[day.toLowerCase()]
                            ),
                            display: "inline-block",
                            width: "50px",
                            height: "30px",
                            padding: "5px",
                          }}
                        >
                          {/* {row[day.toLowerCase()]} */}
                          {formatHours(row[day.toLowerCase()])}
                        </Box>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
            <Stack
              marginTop={3}
              direction="row"
              spacing={2}
              padding={2}
              justifyContent="flex-end"
            >
              <Button
                variant="contained"
                color="success"
                size="large"
                disableElevation
                disabled={row?.status == "Close" || row?.status == "Rejected"}
                onClick={() => setIsRejected(true)}
              >
                {t("reject")}
              </Button>
              <Button
                variant="contained"
                color="success"
                size="large"
                disableElevation
                disabled={row?.status == "Close" || row?.status == "Rejected"}
                onClick={handleApproveAction}
              >
                {t("approve")}
              </Button>
            </Stack>
            {isRejected && (
              <Box sx={timeSheetCommentsBoxStyle}>
                <form
                  noValidate
                  onSubmit={timeSheetForm.handleSubmit(onSubmit)}
                >
                  {fieldSchema?.map((field, index) => (
                    <FormFields
                      key={field.name}
                      fieldProperties={field}
                      form={updatingFormState}
                    />
                  ))}
                  <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <LoadingButton
                      sx={{ marginTop: 3 }}
                      size="large"
                      type="submit"
                      variant="contained"
                      color="success"
                      disableElevation
                      disabled={!(isValid && isDirty)}
                      loading={updateIsLoading}
                    >
                      {t("submit")}
                    </LoadingButton>
                  </Box>
                </form>
              </Box>
            )}
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default TimeSheetDialog;
