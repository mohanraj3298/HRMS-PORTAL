import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import React from "react";
import { validationRegex } from "../../../../../Dashboard/src/common/constant";
import {
  CardContentKeyStyle,
  CardContentValueStyle,
  DashboardCardStyle,
} from "../style";

interface Props {
  count?: number | string;
  cardList?: any;
  title?: string;
}

const CardComponent = ({ count, cardList = [], title }: Props) => {
  const getFormattedCount = (value) =>
    value?.toString()?.replace(validationRegex.NUMBER_WITH_SINGLE_DIGIT, "0$1");

  return (
    <React.Fragment>
      <Typography variant="h6" color="primary" mb={2}>
        {title} - {count}
      </Typography>
      <Grid container justifyContent="space-between" alignItems="center" mb={2}>
        {cardList?.map(({ key, color, count }) => (
          <Grid item xs={2} key={key}>
            <Card sx={DashboardCardStyle}>
              <CardContent sx={{ paddingY: "32px" }}>
                <Typography variant="h5" sx={CardContentKeyStyle}>
                  {key}
                </Typography>
                <Box color={color} sx={CardContentValueStyle} component="div">
                  {getFormattedCount(count) || 0}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </React.Fragment>
  );
};

export default CardComponent;
