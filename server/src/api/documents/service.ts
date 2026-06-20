import fs from "fs";

export const downloadFileService = (fileName, next) => {
  const imagesDir = fs.readdirSync("public/images");
  if (imagesDir && imagesDir?.some((file) => file === fileName)) {
    const fileContent = fs.readFileSync(`public/images/${fileName}`);
    return fileContent;
  } else {
    next({ message: `${fileName} not found` });
  }
};

export const uploadFileService = (file, next) => {
  if (file) {
    return {
      filename: file.filename,
      originalname: file.originalname,
    };
  } else {
    next({ message: "Upload proper file format" });
  }
};
