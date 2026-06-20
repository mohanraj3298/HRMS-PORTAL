import http from "http";
import express from "./src/common/express/index";
import config from "./src/config";
import db from "./src/common/mssql";
import routes from "./src/api";
import scheduleJobs from "./src/common/scheduleJobs";

const app = express(config.apiRoot, routes);
const server = http.createServer(app);

if (!Promise.allSettled) {
    Promise.allSettled = (promises) =>
        Promise.all(
            promises.map((promise, i) =>
                promise
                    .then((value) => ({
                        status: "fulfilled",
                        value,
                    }))
                    .catch((reason) => ({
                        status: "rejected",
                        reason,
                    }))
            )
        );
}

if (config.mssqlConnect) {
    (async () => {
        try {
            await db.sequelize.authenticate();
            // db.sequelize.sync();
            scheduleJobs();
            console.log("Connection has been established successfully...");
        } catch (error) {
            console.error("Unable to connect to the database:", error);
        }
    })();
}

setImmediate(() =>
    server.listen(config.port, () => {
        console.log(
            `express-backend listening at http://localhost:${config.port}`,
            config.env
        );
    })
);

export default app;
