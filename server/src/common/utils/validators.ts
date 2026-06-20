import { check, validationResult } from "express-validator";

export const requestValidator = (req) => {
    const isEmpty = Object.keys(req.body).length > 0;
    const errors = validationResult(req)
        .array()
        .map((x) => x.msg)
        .join(" & ");
    return { message: !isEmpty ? "Does not allow to be null request" : errors };
};

export const leaveTypeUpdateValidator = [
    check("leaveType")
        .notEmpty()
        .trim()
        .optional()
        .withMessage("leaveType value to be not null"),
    check("leaveDaysCount")
        .notEmpty()
        .optional()
        .withMessage("leaveDaysCount value to be not null"),
];

export const holidayUpdateValidator = [
    check("eventDate")
        .notEmpty()
        .isDate()
        .optional()
        .withMessage("eventDate value to be not null"),
    check("eventName")
        .notEmpty()
        .optional()
        .withMessage("eventName value to be not null"),
];
