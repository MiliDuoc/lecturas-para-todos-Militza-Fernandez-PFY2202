module.exports = {
  testEnvironment: "jest-fixed-jsdom",

  extensionsToTreatAsEsm: [".jsx"],

  setupFiles: [
    "<rootDir>/src/test/polyfills.cjs",
  ],

  setupFilesAfterEnv: [
    "<rootDir>/src/test/setupTests.js",
  ],

  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },

  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/mocks/browser.js",
  ],

  coverageThreshold: {
    global: {
      statements: 70,
      functions: 70,
      lines: 70,
    },
  },
}
