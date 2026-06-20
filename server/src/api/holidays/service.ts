import { notFoundError } from "../../common/response";
import Holidays from "../../models/holidays";

export const getAllHolidaysService = () => {
    return new Promise((resolve, reject) => {
        Holidays.findAll({}).then(resolve).catch(reject);
    });
};

export const getHolidayByIdService = (holidayId) => {
    return new Promise((resolve, reject) => {
        Holidays.findByPk(holidayId)
            .then((data) => {
                if (!data) {
                    return notFoundError(reject, "Holiday not found");
                }
                resolve(data);
            })
            .catch(reject);
    });
};

export const createHolidayService = (addData) => {
    return new Promise((resolve, reject) => {
        Holidays.findOne({
            where: {
                eventDate: new Date(addData?.eventDate),
            },
        })
            .then((data) => {
                if (data) {
                    return reject({ message: "Holiday is already exists" });
                }
                Holidays.create(addData).then(resolve).catch(reject);
            })
            .catch(reject);
    });
};

export const updateHolidayService = (holidayId, updateData) => {
    return new Promise((resolve, reject) => {
        Holidays.findByPk(holidayId)
            .then((data) => {
                if (!data) {
                    return notFoundError(reject, "Holiday not found");
                }
                return data.update(updateData);
            })
            .then(() => resolve({ message: "Holiday updated successfully" }))
            .catch((err) =>
                reject({
                    message:
                        (err.name == "SequelizeUniqueConstraintError" &&
                            "EventDate must be unique") ||
                        err,
                })
            );
    });
};

export const deleteHolidayService = (holidayId) => {
    return new Promise((resolve, reject) => {
        Holidays.findByPk(holidayId)
            .then((data) => {
                if (!data) {
                    return notFoundError(reject, "Holiday not found");
                }
                data.destroy();
                resolve({ message: "Holiday deleted successfully" });
            })
            .catch(reject);
    });
};
