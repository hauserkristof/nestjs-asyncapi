import type { Config } from 'jest';
// @ts-expect-error: .ts extension required for Node's native TS config loading
import { baseConfig } from './jest-base.config.ts';

export const e2eConfig: Config = {
  ...baseConfig,
  setupFiles: ['./test/configs/jest-e2e.setup.ts'],
  testRegex: '.\\.e2e-spec\\.ts$',
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        astTransformers: {
          before: ['test/configs/jest-swagger-plugin.js'],
        },
      },
    ],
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
};

export default e2eConfig;
