import { getEnvVar, run, selectOption } from './utils';

const home = getEnvVar('HOME');
const terminal = getEnvVar('TERMINAL');
const editor = getEnvVar('EDITOR');

const configs: Record<string, string> = {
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
  starship: `${home}/.config/starship.toml`,
  xresources: `${home}/.Xresources`,
};

const choice = selectOption('Edit config file:', Object.keys(configs));
if (choice === undefined) process.exit(0);
const configPath = configs[choice];

run({
  command: terminal,
  args: ['-e', editor, configPath],
});
