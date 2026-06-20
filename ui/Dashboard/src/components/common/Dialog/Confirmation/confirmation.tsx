import { Box, DialogTitle } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import * as React from "react";

// const Transition = React.forwardRef(function Transition(
//     props: TransitionProps & {
//         children: React.ReactElement<any, any>;
//     },
//     ref: React.Ref<unknown>
// ) {
//     return <Slide direction="up" ref={ref} {...props} />;
// });

interface Props {
  onOpen?: boolean;
  handleClose?: (text: boolean) => void;
  text?: string;
  titleContent?: any;
  buttonColor?: string | any;
  actions?: any[];
}

export default function ConfirmationDialog({
  onOpen = false,
  handleClose,
  text = "exit",
  titleContent = {},
  buttonColor = "primary",
  actions = [],
}: Props) {
  const [open, setOpen] = React.useState(onOpen);
  // const { t } = useTranslation();
  React.useEffect(() => {
    setOpen(onOpen);
  }, [onOpen]);

  const handleYesClose = () => {
    onOpen = false;
    setOpen(false);
    if (handleClose) {
      handleClose(true);
    }
  };

  const handleNoClose = () => {
    onOpen = false;
    setOpen(false);
    if (handleClose) {
      handleClose(false);
    }
  };

  return (
    <div>
      <Dialog
        open={open}
        // TransitionComponent={Transition}
        keepMounted
        fullWidth
        maxWidth="xs"
        onClose={(_, reason) => {
          if (reason !== "backdropClick") {
            handleYesClose();
          }
        }}
      >
        {titleContent.title && (
          <Box className="application-header">
            <DialogTitle
              className="p-0"
              sx={{
                display: "flex",
                width: "100%",
                justifyContent: "space-between",
              }}
            >
              <Box>{titleContent.title?.toUpperCase()}</Box>
              <Box>{titleContent.subTitle}</Box>
            </DialogTitle>
          </Box>
        )}
        <DialogContent
          sx={{
            minHeight: "100px",
          }}
        >
          <DialogContentText textAlign="center">{text}</DialogContentText>
        </DialogContent>
        <DialogActions
          sx={{
            paddingRight: "20px",
            paddingBottom: "20px",
          }}
        >
          <Button
            variant="contained"
            size="large"
            disableElevation
            className="cancel-button"
            onClick={handleNoClose}
          >
            {actions[0]}
          </Button>
          <Button
            size="large"
            variant="contained"
            disableElevation
            color={"secondary"}
            // sx={curvedButton}
            onClick={handleYesClose}
          >
            {actions[1]}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
