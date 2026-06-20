const HtmlWebPackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const Dotenv = require("dotenv-webpack");
const deps = require("./package.json").dependencies;
module.exports = (_, argv) => ({
  output: {
    publicPath: "http://localhost:3004/",
  },

  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
  },

  devServer: {
    port: 3004,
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
        type: "javascript/auto",
      },
    ],
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "AttendanceManagement",
      filename: "remoteEntry.js",
      remotes: {
        Dashboard: "Dashboard@http://localhost:3000/remoteEntry.js",
        EmployeeManagement:
          "EmployeeManagement@http://localhost:3001/remoteEntry.js",
        LeaveManagement: "LeaveManagement@http://localhost:3003/remoteEntry.js",
      },
      exposes: {
        "./AttendancePage": "./src/page/Attendance/index.ts",
        "./AttendanceHooks": "./src/hook/api/attendance.tsx",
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
