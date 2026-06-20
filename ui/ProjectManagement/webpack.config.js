const HtmlWebPackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const Dotenv = require("dotenv-webpack");
const deps = require("./package.json").dependencies;
const path = require("path");

/**
 * @typedef {import("webpack").Configuration} Configuration
 */
module.exports = (_, argv) =>
  /** @type {Configuration} */ ({
    entry: path.resolve(__dirname, "./src/index.ts"),
    output: {
      path: path.resolve(__dirname, "dist"),
      publicPath: "http://localhost:3002/",
    },

    resolve: {
      extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
    },

    devServer: {
      port: 3002,
      historyApiFallback: true,
      hot: false,
    },

    devtool: "inline-source-map",

    module: {
      rules: [
        {
          test: /\.m?js/,
          type: "javascript/auto",
          resolve: {
            fullySpecified: false,
          },
        },
        {
          test: /\.(css|s[ac]ss)$/i,
          use: ["style-loader", "css-loader", "postcss-loader"],
        },
        {
          test: /\.(png|jpe?g|gif)$/i,
          use: [
            {
              loader: "file-loader",
            },
          ],
        },
        {
          test: /\.(ts|tsx|js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
          },
        },
        {
          test: /\.json$/,
          loader: "json-loader",
          type: "javascript/auto", // specify the type explicitly
        },
      ],
    },

    plugins: [
      new ModuleFederationPlugin({
        name: "ProjectManagement",
        filename: "remoteEntry.js",
        remotes: {
          Dashboard: "Dashboard@http://localhost:3000/remoteEntry.js",
          LeaveManagement:
            "LeaveManagement@http://localhost:3003/remoteEntry.js",
        },
        exposes: {
          "./projects": "./src/pages/Project/index.ts",
          "./tasks": "./src/pages/Task/index.ts",
          "./timeSheets": "./src/pages/TimeSheet/index.ts",
        },
        shared: {
          ...deps,
          react: {
            singleton: true,
            requiredVersion: deps.react,
          },
          "react-dom": {
            singleton: true,
            requiredVersion: deps["react-dom"],
          },
        },
      }),
      new HtmlWebPackPlugin({
        template: "./src/index.html",
      }),
      new Dotenv(),
    ],
  });
