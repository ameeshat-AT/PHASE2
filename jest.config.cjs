module.exports = {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',

  // Tell Jest exactly what file extensions your test files use
   testMatch: [  '<rootDir>/day5/**/app.test.ts', 
    '<rootDir>/day5/**/app.test.ts'],

  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        useESM: true,
        // Points ts-jest directly to your TS configuration definitions
        tsconfig: 'tsconfig.json',
      },
    ],
  },

  moduleNameMapper: {
       '^(\\.\\.?\\/.+)\\.js$': '$1',
  },
};