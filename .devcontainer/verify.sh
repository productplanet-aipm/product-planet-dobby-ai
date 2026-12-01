#!/bin/bash
set -euo pipefail
command -v node >/dev/null || { echo "Missing Node.js. Rebuild with the starter Dev Container."; exit 1; }
exec env -i HOME="$HOME" PATH="$PATH" LANG=C node "$(dirname -- "$0")/toolchain.mjs" verify
