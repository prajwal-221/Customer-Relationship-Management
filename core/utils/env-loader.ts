type DotenvOptions = {
  path?: string;
  override?: boolean;
};

type DotenvResult = {
  parsed?: Record<string, string>;
  error?: Error;
};

let dotenv: { config: (options?: DotenvOptions) => DotenvResult } | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  dotenv = require('dotenv');
} catch {
  dotenv = null;
}
import { existsSync } from 'fs';
import { resolve } from 'path';

let isLoaded = false;

export function loadEnvironment(options?: DotenvOptions): DotenvResult {
  if (isLoaded) {
    return { parsed: {} };
  }

  if (!dotenv) {
    return {
      error: new Error('dotenv is not installed. Run npm install to add it.'),
    };
  }

  const env =
    process.env.ENVIRONMENT ||
    process.env.NODE_ENV ||
    'development';

  const rootPath = process.cwd();
  const envFile = resolve(rootPath, `.env.${env}`);

  let result: DotenvResult;

  if (existsSync(envFile)) {
    result = dotenv.config({
      path: envFile,
      override: false,
      ...options,
    });
  } else {
    result = {
      error: new Error(`Environment file not found: ${envFile}`),
    };
  }

  if (result.error) {
    console.warn(`Warning: Environment file not found: ${envFile}`);
    console.warn(`   Environment: ${env}`);
    console.warn('   Using system environment variables and defaults.');
  } else {
    const loadedCount = Object.keys(result.parsed ?? {}).length;
    if (loadedCount > 0) {
      console.log(`Environment variables loaded (${loadedCount} variables)`);
      console.log(`   Environment: ${env}`);
      console.log(`   File: ${envFile}`);
    }
  }

  isLoaded = true;
  return result;
}
