import { ProjectStatus } from "./enum";

export const projectStatusOptions = [
  { key: "On Track", value: "On Track" },
  { key: "In Progress", value: "In Progress" },
  { key: "On Hold", value: "On Hold" },
  { key: "Completed", value: "Completed" },
];

export const viewDialogCaptions = [
  { key: "name" },
  { key: "description" },
  { key: "status", color: ProjectStatus },
  { key: "createdAt", name: "StartDate" },
];

export const cardData = [
  { key: "On Track", color: ProjectStatus["On Track"] },
  { key: "In Progress", color: ProjectStatus["In Progress"] },
  { key: "On Hold", color: ProjectStatus["On Hold"] },
  { key: "Completed", color: ProjectStatus["Completed"] },
];

export const sprintHeaders = {
  name: "Sprint ID",
  status: "Sprint",
  createdAt: "Start Date",
  updatedAt: "End Date",
  totalDays: "Total Days",
  daysCount: "Remaining Days",
};
