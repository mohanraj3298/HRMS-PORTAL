import { environmentalVariable } from "Dashboard/environmentalVariable";
import axios from "axios";
import React from "react";

const useProfilePhotoUrl = (selectedFile) => {
  const [previewState, setPreviewState] = React.useState({
    open: false,
    url: "",
    fileType: "",
  });

  React.useEffect(() => {
    if (selectedFile && selectedFile.length > 0) {
      const file = selectedFile[0];
      const fileType = file.name?.split(".").pop().trim();

      (async () => {
        const response = await axios.get(
          `${environmentalVariable.BASE_URL}/document/download/${selectedFile}`,
          { responseType: "arraybuffer" }
        );
        const base64String = btoa(
          new Uint8Array(response.data).reduce(
            (data, byte) => data + String.fromCharCode(byte),
            ""
          )
        );
        const mimeType =
          fileType === "pdf" ? "application/pdf" : `image/${fileType}`;
        const dataUrl = `data:${mimeType};base64,${base64String}`;
        setPreviewState({
          open: false,
          url: dataUrl,
          fileType: fileType,
        });
      })();
    }
  }, [selectedFile]);

  return { previewState, setPreviewState };
};

export default useProfilePhotoUrl;
