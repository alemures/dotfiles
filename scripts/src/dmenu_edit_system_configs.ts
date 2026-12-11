import { getEnvVar, run, selectOption } from './utils';

const terminal = getEnvVar('TERMINAL');
const editor = getEnvVar('EDITOR');

const configs: Record<string, string> = {
  'dhcpcd.conf': '/etc/dhcpcd.conf',
  'resolv.conf': '/etc/resolv.conf',
  'sources.list': '/etc/apt/sources.list',
  fstab: '/etc/fstab',
  hosts: '/etc/hosts',
  interfaces: '/etc/network/interfaces',
  passwd: '/etc/passwd',
  shadow: '/etc/shadow',
  sudoers: '/etc/sudoers',
};

const choice = selectOption('Edit system config file:', Object.keys(configs));
if (choice === undefined) process.exit(0);
const configPath = configs[choice];

// Root requires full path to editor as it was installed via mise
const editorFullPathOutput = run({
  command: 'which',
  args: [editor],
});

run({
  command: terminal,
  args: [
    '-e',
    'env',
    `SUDO_EDITOR=${editorFullPathOutput.stdout.trim()}`,
    'sudoedit',
    configPath,
  ],
});
