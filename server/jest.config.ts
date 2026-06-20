import type { Config } from "jest";

const config: Config = {
  // bail: 1, // Stop running tests after `n` failures
  clearMocks: true, // Automatically clear mock calls, instances, contexts, and results before every test
  collectCoverage: true, // Collect coverage information
  coverageDirectory: "coverage", // Directory for coverage files
  coverageProvider: "v8", // Coverage provider
  // moduleDirectories: ["node_modules"], // Directories to search for modules
  moduleFileExtensions: [
    "js",
    "mjs",
    "cjs",
    "jsx",
    "ts",
    "tsx",
    "json",
    "node",
  ], // File extensions for modules
  // rootDir: "", // Root directory
  // setupFilesAfterEnv: ["<rootDir>/src/test/setup.ts"], // Setup files to run before each test suite
  testEnvironment: "node", // Test environment
  testMatch: ["**/?(*.)+(spec|test).ts"],
  transform: {
    "^.+\\.tsx?$": "ts-jest", // Transform TypeScript files using ts-jest
  },
  // verbose: true, // Output detailed information during test runs
};

export default config;
