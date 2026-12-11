import {
  spawnSync,
  SpawnSyncOptionsWithStringEncoding,
  SpawnSyncReturns,
} from 'child_process';
import os from 'os';
import path from 'path';

const scriptName = path.basename(process.argv[process.argv.length - 1]);
const isDebug = getEnvVar('DEBUG', '');

process.on('uncaughtException', function (err) {
  if (isDebug) console.error('ERROR:', err);
  alertError(err.message);
  process.exitCode = 1;
});

export function getEnvVar(name: string, defaultValue?: string) {
  const value = process.env[name];
  if (value !== undefined) {
    return value;
  } else if (defaultValue !== undefined) {
    return defaultValue;
  }
  throw new Error(`Missing env variable ${name}`);
}

export function alertInfo(message: string) {
  spawnSync('notify-send', ['-u', 'normal', '-t', '5000', scriptName, message]);
}

export function alertError(message: string) {
  spawnSync('notify-send', [
    '-u',
    'critical',
    '-t',
    '5000',
    scriptName,
    message,
  ]);
}

function checkExitOnFailure(result: SpawnSyncReturns<string>, command: string) {
  if (result.status === 0 && !result.error) return;

  const message =
    result.error?.message ??
    (result.stderr.trim() ||
      `Command ${command} failed: (${String(result.signal ?? result.status)})`);
  alertError(message);
  if (isDebug) console.error('ERROR:', message);
  process.exit(result.status ?? 1);
}

interface RunArgsOptions {
  input?: string;
  cmd?: string;
  shell?: boolean;
  exitOnFailure?: boolean;
}

interface RunArgs {
  command: string;
  args?: string[];
  options?: RunArgsOptions;
}

export function run({ command, args = [], options = {} }: RunArgs) {
  const spawnOptions = {
    encoding: 'utf8',
    input: options.input,
    cwd: options.cmd,
    shell: options.shell,
  } as SpawnSyncOptionsWithStringEncoding;

  const { exitOnFailure = true } = options;

  if (isDebug) console.log('COMMAND:', command, args);

  const result = spawnSync(command, args, spawnOptions);
  if (exitOnFailure) {
    checkExitOnFailure(result, command);
  }
  return result;
}

export function selectOption(prompt: string, choices: string[]) {
  if (choices.length === 0) return;

  const result = run({
    command: 'rofi',
    args: ['-dmenu', '-i', '-no-custom', '-p', prompt],
    options: { input: choices.join(os.EOL), exitOnFailure: false },
  });

  // Rofi uses status 1 for cancellation as well as startup errors.
  if (result.status === 1 && !result.stderr.trim()) return;
  checkExitOnFailure(result, 'rofi');

  const choice = result.stdout.trim();
  if (choices.includes(choice)) return choice;
}
