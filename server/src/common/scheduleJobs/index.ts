import cron from "node-cron";
import {
  getEmailTemplate,
  sendTemplatedEmail,
} from "../../api/email-service/emailService";
import AttendanceRecords from "../../models/attendance-records";
import Employees from "../../models/employees";
import Holidays from "../../models/holidays";
import Sprints from "../../models/sprint";
import db from "../mssql";
import { calculateDaysCountAndStatus } from "../utils/helpers";

const { sequelize } = db;

const weekOffAttendanceSchedule = () => {
  sequelize.transaction(async (t) => {
    const activeEmployeesId = (
      await Employees.findAll({ where: { isActive: true } })
    ).map((x) => x.getDataValue("empId"));

    const employeesBulkWeekOffData = activeEmployeesId.map((x) => ({
      date: new Date().toISOString(),
      type: "WeekOff",
      status: "off",
      employeeId: x,
    }));
    await AttendanceRecords.bulkCreate(employeesBulkWeekOffData, {
      transaction: t,
    })
      .then((data) => data)
      .catch((err) => err);
  });
};

const holidayAttendanceSchedule = () => {
  sequelize.transaction(async (t) => {
    const holidays = (await Holidays.findAll({})).map((x) =>
      x.getDataValue("eventDate")
    );

    const activeEmployeesId = (
      await Employees.findAll({ where: { isActive: true } })
    ).map((x) => x.getDataValue("empId"));

    if (holidays.includes(new Date().toISOString())) {
      const employeesBulkHolidayData = activeEmployeesId.map((x) => ({
        date: new Date().toISOString(),
        type: "Holiday",
        status: "off",
        employeeId: x,
      }));

      await AttendanceRecords.bulkCreate(employeesBulkHolidayData, {
        transaction: t,
      })
        .then((data) => data)
        .catch((err) => err);
    }
  });
};

export const employeeEmailSchedule = async () => {
  sequelize.transaction(async (t) => {
    const employees = await Employees.findAll();
    const today = new Date();

    employees.forEach(async (employee: any) => {
      const birthday = new Date(employee?.dob);
      const anniversary = new Date(employee.dateOfJoining);
      const recipientName = `${employee?.firstName} ${employee?.lastName}`;
      if (
        birthday.getDate() === today.getDate() &&
        birthday.getMonth() === today.getMonth()
      ) {
        const birthdayTemplateWithRecipient = await getEmailTemplate(
          "birthdayTemplate",
          recipientName
        );

        await sendTemplatedEmail(
          employee.emailId,
          "Happy Birthday!",
          birthdayTemplateWithRecipient
        );
      }

      if (
        anniversary.getDate() === today.getDate() &&
        anniversary.getMonth() === today.getMonth()
      ) {
        const anniversaryTemplateWithRecipient = await getEmailTemplate(
          "anniversaryTemplate",
          recipientName
        );

        await sendTemplatedEmail(
          employee.emailId,
          "Happy Work Anniversary!",
          anniversaryTemplateWithRecipient
        );
      }
    });
  });
};

const updateSprintDaysCount = async () => {
  const sprints = await Sprints.findAll();

  for (const sprint of sprints as any) {
    const { daysCount, status } = calculateDaysCountAndStatus(
      new Date(sprint.startDate),
      new Date(sprint.endDate)
    );
    sprint.daysCount = daysCount;
    sprint.status = status;
    await sprint.save();
  }
};

cron.schedule("0 0 * * 6,0", weekOffAttendanceSchedule);
cron.schedule("0 0 * * *", holidayAttendanceSchedule);
cron.schedule("0 0 * * *", employeeEmailSchedule);
cron.schedule("* * * * *", updateSprintDaysCount);

export default () => cron;
