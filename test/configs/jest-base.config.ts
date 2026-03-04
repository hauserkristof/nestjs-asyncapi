import type { Config } from 'jest';

export const baseConfig: Config = {
  moduleFileExtensions: ['js', 'mjs', 'json', 'ts', 'tsx', 'jsx'],
  rootDir: '../../',
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
    '^.+\\.m?jsx?$': [
      'babel-jest',
      {
        presets: [
          ['@babel/preset-env', { targets: { node: 'current' } }],
          '@babel/preset-react',
        ],
        compact: false,
      },
    ],
  },
  transformIgnorePatterns: [
    '/node_modules/(@asyncapi/generator|fs\\.extra|fs-extra|mkdirp)/',
  ],
  testTimeout: 30000,
  collectCoverageFrom: ['**/*.(t|j)s'],
  coverageDirectory: './coverage',
  testEnvironment: 'node',
  moduleNameMapper: {
    '#lib(|/.*)$': '<rootDir>/lib/$1',
    '#sample(|/.*)$': '<rootDir>/sample/$1',
    '#test(|/.*)$': '<rootDir>/test/$1',
  },
};

export default baseConfig;
