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
      publicPath: "http://localhost:3000/",
    },
    mode: "development",
    resolve: {
      extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
    },

    devtool: "inline-source-map",

    devServer: {
      port: 3000,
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
          test: /\.(png|jpe?g|gif)$/i,
          use: [
            {
              loader: "file-loader",
            },
          ],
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
        name: "Dashboard",
        filename: "remoteEntry.js",
        remotes: {
          ProjectManagement: "ProjectManagement@http://localhost:3002/remoteEntry.js",
          LeaveManagement:
            "LeaveManagement@http://localhost:3003/remoteEntry.js",
          EmployeeManagement:
            "EmployeeManagement@http://localhost:3001/remoteEntry.js",
          AttendanceManagement:
            "AttendanceManagement@http://localhost:3004/remoteEntry.js",
        },
        exposes: {
          "./msalConfig": "./src/common/msal-config.tsx",
          "./appData": "./src/common/app-data.tsx",
          "./layout": "./src/components/common/Layout",
          "./lazyGrid": "./src/components/common/Grid/lazy-grid.tsx",
          "./formFields": "./src/components/common/Form/form-fields.tsx",
          "./dialogs": "./src/components/common/Dialog/index.ts",
          "./grid": "./src/components/common/Grid/grid.tsx",
          "./sidebarLayout": "./src/components/common/Layout/app-sidebar.tsx",
          "./apiClient": "./src/hook/api/api-client",
          "./formField": "./src/components/common/Form/form-fields.tsx",
          "./toast": "./src/components/common/Dialog/Alert/alert.tsx",
          "./fieldArray":
            "./src/components/common/Form/CustomFieldArray/field-array.tsx",
          "./documentApi": "./src/hook/api/document/document.tsx",
          "./environmentalVariable": "./src/common/environment-variable.ts",
          "./fileValidator": "./src/components/common/Form/file-validator.tsx",
          "./autoCompleteDropDown":
            "./src/components/common/Form/AutoCompleteDropdown/autocomplete-dropdown.tsx",
          "./multiSelectDropdown":
            "./src/components/common/Form/MultiSelectDropdown/multiselect-dropdown.tsx",
          "./i18n": "./src/i18n.ts",
          "./confirmationDialog":
            "./src/components/common/Dialog/Confirmation/confirmation.tsx",
          "./searchFilter":
            "./src/components/common/Form/CustomSearchFilter/search-filter.tsx",
          "./enums": "./src/components/enums.ts",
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
    stats: {
      children: true,
    },
  });
