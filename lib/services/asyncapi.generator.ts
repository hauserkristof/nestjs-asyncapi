import Generator from '@asyncapi/generator';
import jsyaml from 'js-yaml';
import os from 'os';
import path from 'path';
import { AsyncApiDocument, AsyncApiTemplateOptions } from '../interface';

let instanceCounter = 0;

export class AsyncapiGenerator {
  private readonly generator: Generator;

  constructor(readonly templateOptions?: AsyncApiTemplateOptions) {
    const targetDir = path.join(
      os.tmpdir(),
      `nestjs-asyncapi-${process.pid}-${++instanceCounter}`,
    );
    this.generator = new Generator('@asyncapi/html-template', targetDir, {
      forceWrite: true,
      entrypoint: 'index.html.js',
      output: 'string',
      templateParams: {
        singleFile: true,
        ...templateOptions,
      },
    });
  }

  public async generate(contract: AsyncApiDocument): Promise<string> {
    const yaml = jsyaml.dump(contract);
    return this.generator.generateFromString(yaml, {
      resolve: {
        file: false,
      },
    });
  }
}
