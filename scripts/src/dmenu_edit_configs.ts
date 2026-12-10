import os from 'os';
import { getEnvVar, run } from './utils';

const home = getEnvVar('HOME');
const terminal = getEnvVar('TERMINAL');
const editor = getEnvVar('EDITOR');

const configs: Record<string, string | undefined> = {
  alacritty: `${home}/.config/alacritty/alacritty.toml`,
  bash_aliases: `${home}/.bash_aliases`,
  bash: `${home}/.bashrc`,
  dunst: `${home}/.config/dunst/dunstrc`,
  fontconfig: `${home}/.config/fontconfig/fonts.conf`,
  i3: `${home}/.config/i3/config`,
  i3status: `${home}/.config/i3status/config`,
  nvim: `${home}/.config/nvim/init.lua`,
  picom: `${home}/.config/picom/picom.conf`,
  profile: `${home}/.profile`,
  rofi: `${home}/.config/rofi/config.rasi`,
  xresources: `${home}/.Xresources`,
};

const dmenuResult = run({
  command: 'dmenu',
  args: ['-i', '-p', 'Edit config file:'],
  options: { input: Object.keys(configs).join(os.EOL), silentExit: true },
});

const configPath = configs[dmenuResult.stdout.trim()];
if (!configPath) throw new Error('Invalid config option');

run({
  command: terminal,
  args: ['-e', editor, configPath],
});
