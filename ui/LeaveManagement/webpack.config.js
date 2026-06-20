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
      publicPath: "http://localhost:3003/",
    },

    resolve: {
      extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
    },

    devServer: {
      port: 3003,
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
        name: "LeaveManagement",
        filename: "remoteEntry.js",
        remotes: {
          Dashboard: "Dashboard@http://localhost:3000/remoteEntry.js",
        },
        exposes: {
          "./holiday": "./src/pages/Holiday/index.ts",
          "./leavetype": "./src/pages/LeaveType/index.ts",
          "./leave": "./src/pages/Leave/index.ts",
          "./leaveTypeApi": "./src/hooks/api/LeaveTypeApi.tsx",
          "./leaveApi": "./src/hooks/api/LeaveApi.tsx",
          "./holidayApi": "./src/hooks/api/HolidayApi.tsx",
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
