import fs from "fs";
import { downloadFileService, uploadFileService } from "./service";

jest.mock("fs");

const next = jest.fn();

describe("Documents", () => {
  let readFileSync: jest.Mock, readdirSync: jest.Mock;

  beforeEach(() => {
    readdirSync = fs.readdirSync = jest.fn();
    readFileSync = fs.readFileSync = jest.fn();
  });

  it("GET - download file", () => {
    const mockFileName = "1711102797513testFile.png";
    const mockBufferedFileContent = Buffer.from(mockFileName);
    readdirSync.mockReturnValue([mockFileName]);
    readFileSync.mockReturnValue(mockBufferedFileContent);
    expect(downloadFileService(mockFileName, next)).toBe(
      mockBufferedFileContent
    );
    expect(readdirSync).toHaveReturnedWith([mockFileName]);
    expect(readFileSync).toHaveReturnedWith(mockBufferedFileContent);
  });

  it("GET - check error while download the file", () => {
    const fileName = "1711102797513test.pdf";
    const error = { message: `${fileName} not found` };
    const mockedFileNames = [
      "1711102797513testFile.pdf",
      "1711102797513testing.png",
    ];
    readdirSync.mockReturnValue(mockedFileNames);
    expect(downloadFileService(fileName, next)).toBeUndefined();
    expect(next).toHaveBeenCalledWith(error);
  });

  it("POST - upload file", () => {
    const mockFile = {
      originalname: "testFile.png",
      filename: "1711102797513testFile.png",
    };
    expect(uploadFileService(mockFile, next)).toEqual(mockFile);
    expect(next).not.toHaveBeenCalled();
  });

  it("POST - check error while uploading file", () => {
    const error = { message: "Upload proper file format" };
    expect(uploadFileService(null, next)).toBeUndefined();
    expect(next).toHaveBeenCalledWith(error);
  });
});
