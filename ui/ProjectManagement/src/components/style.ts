// import img from "./Project/Team.jpg";

export const maximizeButton = {
  p: 1,
  "&.hover": {
    backgroundColor: "transparent !important",
  },
};
export const dialogStyle = {
  ".MuiPaper-root": {
    borderRadius: 6,
    // backgroundImage: `url(${img})`,
    // backgroundRepeat: "no-repeat",
    // backgroundPosition: "center",
    // backgroundSize: "cover",
  },
  ".application-header": {
    padding: 3,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ".application-footer": {
    paddingTop: "170px",
    justifyContent: "start",
  },
};

export const dataGridStyles = {
  "& .MuiDataGrid-cell--textLeft": {
    padding: "0",
  },
};

export const timeSheetCommentsBoxStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  border: 1,
  padding: 5,
  borderRadius: 2,
  borderColor: "grey.300",
  width: "500px",
  height: "200px",
  marginLeft: "200px",
};
