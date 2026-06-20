import dotenv from "dotenv";
import path from "path";

dotenv.config({
    path: path.join(__dirname, "../.env"),
});

const requireProcessEnv: any = (name: string) => {
    if (!process.env?.[name]) {
        throw new Error("You must set the " + name + " environment variable");
    }
    return process.env?.[name];
};

export default {
    env: process.env.NODE_ENV || "test",
    root: path.join(__dirname, ".."),
    apiRoot: process.env.API_ROOT || "",
    port: requireProcessEnv("PORT"),
    morgon: {
        logger: `${requireProcessEnv(
            "DATABASE_NAME"
        )} :method :url :status :response-time ms`,
    },
    mssqlConnect: {
        database: requireProcessEnv("SQL_DATABASE"),
        username: requireProcessEnv("SQL_USER"),
        password: requireProcessEnv("SQL_PASSWORD"),
        dialect: requireProcessEnv("DATABASE_NAME"),
        dialectOptions: {
            options: {
                encrypt: false,
            },
        },
        host: requireProcessEnv("SQL_HOST"),
        pool: {
            // min: Number(requireProcessEnv("SQL_POOL_MIN")),
            // max: Number(requireProcessEnv("SQL_POOL_MAX")),
            acquire: 30000,
            idle: 10000,
        },
    },
};
