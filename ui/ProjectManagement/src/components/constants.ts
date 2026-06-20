import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import AssignmentLateIcon from "@mui/icons-material/AssignmentLate";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import PanoramaFishEyeIcon from "@mui/icons-material/PanoramaFishEye";
import PlagiarismIcon from "@mui/icons-material/Plagiarism";
import { TaskPriority } from "./enum";

export const initialFilterState = {
  projectId: [],
  status: [],
  sprintId: [],
};

export const taskStatusOptions = [
  { key: "Todo", value: "Todo" },
  { key: "In Progress", value: "In Progress" },
  { key: "In Review", value: "In Review" },
  { key: "In Testing", value: "In Testing" },
  { key: "Done", value: "Done" },
];

export const taskPriorityOptions = [
  { key: "Low", value: "Low" },
  { key: "Medium", value: "Medium" },
  { key: "High", value: "High" },
];

export const viewDialogCaptions = [
  { key: "name" },
  { key: "description" },
  { key: "priority", color: TaskPriority },
  { key: "startDate" },
  { key: "endDate" },
  { key: "status" },
  { key: "assignedBy" },
  { key: "completionDate" },
];

export const taskIcons = {
  "Not Assigned": { Icon: AssignmentLateIcon, color: "inherit" },
  Todo: { Icon: PanoramaFishEyeIcon, color: "disabled" },
  "In Progress": { Icon: AccessTimeFilledIcon, color: "warning" },
  "In Review": { Icon: FactCheckIcon, color: "primary" },
  "In Testing": { Icon: PlagiarismIcon, color: "error" },
  Done: { Icon: CheckCircleIcon, color: "success" },
};

export const getFilterDropdowns = (projects, selectedProjectId) => ({
  status: [
    {
      key: "Not Assigned",
      value: "Not Assigned",
    },
    ...taskStatusOptions,
  ],
  projectId: projects?.map((x) => ({
    key: `${x?.name} - ${x?.projectId}`,
    value: x?.projectId,
  })),
  sprintId: projects
    ?.find((x) => x?.projectId === selectedProjectId)
    ?.sprints?.map((x: any, i) => ({
      key: generateSprint(x?.sprintId),
      value: x?.sprintId,
    })),
});

export const filterDropdownSchema = [
  {
    name: "projectId",
    label: "Project",
    multiple: true,
    fieldtype: "MultiSelectDropdown",
  },
  {
    name: "status",
    label: "Status",
    multiple: true,
    fieldtype: "MultiSelectDropdown",
  },
  {
    name: "sprintId",
    label: "Sprint",
    multiple: true,
    fieldtype: "MultiSelectDropdown",
    dependentField: "projectId",
  },
];

export const generateSprint = (sprintId: string): string => {
  const sprintNumber = Number(sprintId?.slice(-3));
  return `Sprint ${sprintNumber}`;
};

