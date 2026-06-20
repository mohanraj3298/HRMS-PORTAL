import Holidays from "../../models/holidays";
import {
  createHolidayService,
  deleteHolidayService,
  getAllHolidaysService,
  getHolidayByIdService,
  updateHolidayService,
} from "./service";

jest.mock("../../models/holidays", () => ({
  __esModule: true,
  default: {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

const mockAllHolidays = [
  {
    id: 1,
    eventDate: "2024-01-26T00:00:00.000Z",
    eventName: "RePublic",
    optional: false,
  },
  {
    id: 2,
    eventDate: "2024-05-01T00:00:00.000Z",
    eventName: "Farmer",
    optional: false,
  },
];

const mockCreateHoliday = {
  id: 3,
  eventDate: "2024-08-15T00:00:00.000Z",
  eventName: "Independent",
  optional: false,
};

describe("Holidays", () => {
  let findAllHolidays: jest.Mock,
    findOneHoliday: jest.Mock,
    createHoliday: jest.Mock,
    findByPkHoliday: jest.Mock;

  beforeEach(() => {
    findAllHolidays = Holidays.findAll = jest.fn();
    findOneHoliday = Holidays.findOne = jest.fn();
    createHoliday = Holidays.create = jest.fn();
    findByPkHoliday = Holidays.findByPk = jest.fn();
  });

  it("GET - retrieve all holidays", async () => {
    findAllHolidays.mockResolvedValue(mockAllHolidays);
    await expect(getAllHolidaysService()).resolves.toBe(mockAllHolidays);
    expect(Holidays.findAll).toHaveBeenCalled();
  });

  it("GET - retrieve holiday by id", async () => {
    findByPkHoliday.mockResolvedValue(mockAllHolidays[0]);
    await expect(getHolidayByIdService(mockAllHolidays[0].id)).resolves.toBe(
      mockAllHolidays[0]
    );
    expect(Holidays.findByPk).toHaveBeenCalled();
  });

  it("GET - check error while find the holiday", async () => {
    findByPkHoliday.mockResolvedValue(null);
    await expect(getHolidayByIdService(mockAllHolidays[0].id)).rejects.toEqual(
      expect.objectContaining({ message: "Holiday not found", status: 404 })
    );
    expect(Holidays.findByPk).toHaveBeenCalled();
  });

  it("POST - create new holiday", async () => {
    findOneHoliday.mockResolvedValue(null);
    createHoliday.mockResolvedValue(mockCreateHoliday);
    await expect(createHolidayService(mockCreateHoliday)).resolves.toBe(
      mockCreateHoliday
    );
    expect(Holidays.findOne).toHaveBeenCalled();
    expect(Holidays.create).toHaveBeenCalled();
  });

  it("POST - check error while creating existing holiday", async () => {
    const existingHoliday = mockAllHolidays[1];
    findOneHoliday.mockResolvedValue(existingHoliday);
    await expect(createHolidayService(mockCreateHoliday)).rejects.toEqual(
      expect.objectContaining({ message: "Holiday is already exists" })
    );
    expect(Holidays.findOne).toHaveBeenCalled();
  });

  it("PUT - update holiday", async () => {
    const mockInstance = { update: jest.fn() };
    const holiday = { ...mockAllHolidays[1], ...mockInstance };
    const updateData = { eventName: "Farmer Day" };
    findByPkHoliday.mockResolvedValue(holiday);
    await expect(updateHolidayService(holiday.id, updateData)).resolves.toEqual(
      expect.objectContaining({ message: "Holiday updated successfully" })
    );
    expect(Holidays.findByPk).toHaveBeenCalled();
    expect(holiday.update).toHaveBeenCalled();
  });

  it("PUT - check not found error while updating holiday", async () => {
    const updateData = { eventDate: "2024-01-26T00:00:00.000Z" };
    findByPkHoliday.mockResolvedValue(null);
    await expect(updateHolidayService(4, updateData)).rejects.toEqual(
      expect.objectContaining({ message: "Holiday not found", status: 404 })
    );
    expect(Holidays.findByPk).toHaveBeenCalled();
  });

  it("PUT - check unique contraint error while updating holiday", async () => {
    const mockInstance = { update: jest.fn() };
    const holiday = { ...mockAllHolidays[1], ...mockInstance };
    const updateData = { eventDate: "2024-01-26T00:00:00.000Z" };
    const uniqueConstraintError = { name: "SequelizeUniqueConstraintError" };
    findByPkHoliday.mockResolvedValue(holiday);
    holiday.update.mockRejectedValue(uniqueConstraintError);
    await expect(updateHolidayService(holiday.id, updateData)).rejects.toEqual(
      expect.objectContaining({ message: "EventDate must be unique" })
    );
    expect(Holidays.findByPk).toHaveBeenCalled();
    expect(holiday.update).toHaveBeenCalled();
  });

  it("DELETE - delete holiday", async () => {
    const mockInstance = { destroy: jest.fn() };
    const mockDeleteHoliday = { ...mockCreateHoliday, ...mockInstance };
    findByPkHoliday.mockResolvedValue(mockDeleteHoliday);
    await expect(deleteHolidayService(mockDeleteHoliday.id)).resolves.toEqual(
      expect.objectContaining({ message: "Holiday deleted successfully" })
    );
    expect(Holidays.findByPk).toHaveBeenCalled();
    expect(mockDeleteHoliday.destroy).toHaveBeenCalled();
  });

  it("DELETE - check error while deleting holiday", async () => {
    findByPkHoliday.mockResolvedValue(null);
    await expect(deleteHolidayService(mockCreateHoliday.id)).rejects.toEqual(
      expect.objectContaining({ message: "Holiday not found", status: 404 })
    );
    expect(Holidays.findByPk).toHaveBeenCalled();
  });
});
