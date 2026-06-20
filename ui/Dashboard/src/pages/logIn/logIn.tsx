import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { Box, Button, Typography } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getData } from "../../common/app-data";
import { loginRequest } from "../../common/msal-config";

const LoginPage = () => {
  const { t } = useTranslation();
  const user = getData("userMsalData");
  const { instance } = useMsal();
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();

  React.useEffect(() => {
    if (isAuthenticated && Boolean(user?.username)) {
      navigate("/employee");
    }
  }, [isAuthenticated, user]);

  const handleAuthentication = () => {
    instance.loginRedirect(loginRequest);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      {!Boolean(user?.username) && (
        <Box sx={{ textAlign: "center" }}>
          <Typography>{t("sign_in_text")}</Typography>
          <Button
            sx={{ marginTop: 2 }}
            variant="contained"
            onClick={handleAuthentication}
          >
            {t("sign_in_button")}
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default LoginPage;
