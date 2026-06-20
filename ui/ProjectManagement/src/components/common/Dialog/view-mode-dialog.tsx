import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import React from "react";
import { VIEW_DATE_FORMAT } from "../../../common/constant";
import { convertDateFormat } from "../../../common/helpers";
import { dialogStyle, maximizeButton } from "../../style";
import {
  DialogContentBoxStyle,
  DialogTitleBoxStyle,
  DialogTitleStyle,
} from "../style";

interface Props {
  openState: [any, React.Dispatch<React.SetStateAction<any>>];
  title: string;
  dialogCaptions?: any;
}

const DialogComponent = ({ openState, title, dialogCaptions }: Props) => {
  const [onOpen, setOnOpen] = openState;
  const { row, open } = onOpen;

  const handleClose = () => {
    setOnOpen((prevState) => ({ ...prevState, open: false, action: "" }));
  };

  const getValue = (value) => {
    const isDate = new Date(value).toString() !== "Invalid Date";
    if (isDate && value != null) {
      return convertDateFormat(value, VIEW_DATE_FORMAT);
    }
    return value || "---";
  };

  return (
    <Box>
      <Dialog
        open={open}
        sx={dialogStyle}
        fullWidth
        maxWidth="xs"
        onClose={handleClose}
      >
        <Box>
          <DialogTitle sx={DialogTitleStyle}>
            <Box
              color="#73c044"
              sx={DialogTitleBoxStyle}
            >{`${row?.name} ${title}`}</Box>
            <IconButton size="large" sx={maximizeButton} onClick={handleClose}>
              <HighlightOffIcon />
            </IconButton>
          </DialogTitle>
        </Box>
        <DialogContent>
          <Grid container borderRadius={10} direction="column">
            {dialogCaptions?.map(({ key, name, color }, i, arr) => (
              <Grid item key={key} padding={"0px 15px"}>
                <Box sx={DialogContentBoxStyle}>{name || key}:</Box>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    paddingBottom: "10px",
                    marginBottom: "5px",
                    color: color?.[row?.[key]] || "black",
                    borderBottom:
                      i === arr.length - 1 ? "none" : "1.5px solid lightgray",
                    ":first-letter": {
                      textTransform: "capitalize",
                    },
                  }}
                >
                  {getValue(row?.[key])}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default DialogComponent;
