import Switch from "@mui/material/Switch";
import React from "react";
import { getStyle } from "./style";

interface Props {
  isActive: boolean;
  onToggle: () => void;
}

const ToggleSwitch = ({ isActive, onToggle }: Props) => {
  return (
    <Switch
      color="secondary"
      checked={isActive}
      name="isActive"
      inputProps={{ "aria-label": isActive ? "Active" : "InActive" }}
      onChange={onToggle}
      sx={getStyle(isActive)}
    />
  );
};

export default ToggleSwitch;
