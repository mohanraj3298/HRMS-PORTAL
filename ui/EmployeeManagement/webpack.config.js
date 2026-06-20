const HtmlWebPackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const Dotenv = require("dotenv-webpack");
const deps = require("./package.json").dependencies;
module.exports = (_, argv) => ({
  output: {
    publicPath: "http://localhost:3001/",
  },

  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
  },

  devServer: {
    port: 3001,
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
      name: "EmployeeManagement",
      filename: "remoteEntry.js",
      remotes: {
        Dashboard: "Dashboard@http://localhost:3000/remoteEntry.js",
        AttendanceManagement:
          "AttendanceManagement@http://localhost:3004/remoteEntry.js",
      },
      exposes: {
        "./EmployeePage": "./src/pages/Employee/index.ts",
        "./EmployeeApi": "./src/hooks/api/employee.tsx",
        "./ProfilePhotoUrl": "./src/components/common/profile/photo-url.tsx",
        "./MetaDataPage": "./src/pages/MetaData/index.ts",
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
