# Load ls colors.
if [ -x /usr/bin/dircolors ]; then
    test -r ~/.dircolors && eval "$(dircolors -b ~/.dircolors)" || eval "$(dircolors -b)"
fi

alias ls='eza --icons --git --group-directories-first'
alias cat='bat --paging never --theme "Catppuccin Latte"'
alias dir='dir --color=auto'
alias vdir='vdir --color=auto'
alias grep='grep --color=auto'
alias fgrep='fgrep --color=auto'
alias egrep='egrep --color=auto'
alias rgrep='rgrep --color=auto'
alias diff='diff --color=auto'

alias vim='nvim'

# some more ls aliases
alias ll='ls -l'
alias la='ls -A'

alias mv='mv -iv'
alias rm='rm -i'
alias cp='cp -iv'
alias mkd='mkdir -pv'
alias of='lsof -nP +c 15 -iTCP -sTCP:LISTEN'

alias config="/usr/bin/git --git-dir=$HOME/dotfiles --work-tree=$HOME"

