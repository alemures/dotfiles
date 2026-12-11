import os from 'os';
import { alertInfo, getEnvVar, run, selectOption } from './utils';

const home = getEnvVar('HOME');

const lsblkResult = run({
  command: 'lsblk',
  args: ['-rpno', 'name,type,size,mountpoint'],
});

const devices = lsblkResult.stdout
  .trim()
  .split(os.EOL)
  .filter((line) => /^\S+ (part|rom) /.test(line));

const device = selectOption('Mount/Unmount partition:', devices);
if (device === undefined) process.exit(0);
const [name, , , mountpoint] = device.split(' ');

if (mountpoint) {
  run({
    command: 'pkexec',
    args: ['umount', name],
  });
  alertInfo(`Unmounted ${name}`);
} else {
  const findResult = run({
    command: 'find',
    args: [
      '/mnt',
      '/media',
      home,
      '-maxdepth',
      '1',
      '-not',
      '-path',
      '*/.*',
      '-type',
      'd',
    ],
  });

  const directories = findResult.stdout.trim().split(os.EOL);
  const targetDirectory = selectOption('Mount point:', directories);
  if (targetDirectory === undefined) process.exit(0);

  run({
    command: 'pkexec',
    args: ['mount', name, targetDirectory],
  });
  alertInfo(`Mounted ${name} in ${targetDirectory}`);
}
