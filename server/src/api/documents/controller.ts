import { downloadFileService, uploadFileService } from "./service";

export const downloadFile = ({ params }, res, next) => {
  const downloadedFile = downloadFileService(params.fileName, next);
  res.send(downloadedFile);
};

export const uploadFile = ({ file }, res, next) => {
  const uploadedFile = uploadFileService(file, next);
  res.send(uploadedFile);
};
