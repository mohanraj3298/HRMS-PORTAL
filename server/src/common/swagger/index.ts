import path from "path";

const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const yamlPath = path.join(__dirname, "./swagger.yaml");
const swaggerDocument = YAML.load(yamlPath);

export default {
    swaggerServe: swaggerUi.serve,
    swaggerSetup: swaggerUi.setup(swaggerDocument),
};
