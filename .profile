# Default programs
export TERMINAL='alacritty'
export EDITOR='nvim'
export BROWSER='google-chrome'
export QT_QPA_PLATFORMTHEME=qt5ct:qt6ct

# From tzselec
export TZ='Europe/Madrid'

# set PATH so it includes user's private bin if it exists
if [ -d "$HOME/.local/bin" ] ; then
    PATH="$HOME/.local/bin:$PATH"
fi

PATH="/usr/sbin:$PATH"

# if running bash source .bashrc
if [ -n "$BASH_VERSION" ]; then
    . "$HOME/.bashrc"
fi

# Autostart i3 on login
if [ -z "${DISPLAY:-}" ] && [ "${XDG_VTNR:-}" = 1 ] &&
    systemctl -q is-active graphical.target; then
    exec startx
fi
