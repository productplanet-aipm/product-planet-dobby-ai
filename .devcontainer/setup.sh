#!/bin/bash
set -euo pipefail
umask 077

if [[ $(id -u) == 0 ]]; then
  echo "Run setup as the Codespace user, without sudo." >&2
  exit 1
fi

command -v node >/dev/null || { echo "Node.js is missing. Rebuild with the starter Dev Container."; exit 1; }
command -v flock >/dev/null || { echo "The container is missing flock. Rebuild with the starter Dev Container."; exit 1; }

state="$HOME/.local/share/product-planet"
mkdir -p -- "$state"
if ! flock -n "$state" /bin/bash -c '
  exec env -i HOME="$HOME" PATH="$PATH" LANG=C     node "$(dirname -- "$1")/toolchain.mjs" setup
' bash "$0"; then
  echo "Setup did not finish. If another setup is running, wait for it. Then retry with bash .devcontainer/setup.sh." >&2
  exit 1
fi
