import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import compression from "compression";
import path from "path";
import logger from "morgan";
import config from "../../config";
import { globalErrorHandler } from "../response";
import swagger from "../swagger/index";

export default (apiRoot, routes) => {
    const app = express();
    const forceSSL = require("express-force-ssl");

    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());

    app.use(express.static(path.join(__dirname, "public")));

    app.set("view engine", "ejs");
    app.set("views", path.join(__dirname, "views"));
    app.get("/", (req, res) => {
        res.render("index.ejs");
    });

    if (config.env === "production") {
        app.set("forceSSLOptions", {
            enable301Redirects: false,
            trustXFPHeader: true,
        });
        app.use(forceSSL);
    }

    app.use(cors());
    app.options("*", cors());

    app.use(compression());

    app.use(logger(config.morgon.logger));

    app.use(bodyParser.urlencoded({ extended: false }));
    app.use(bodyParser.json());

    app.use("/api-docs", swagger.swaggerServe, swagger.swaggerSetup);

    app.use(apiRoot, routes);
    app.use(globalErrorHandler);

    return app;
};
