#!/bin/sh
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cp "$ROOT/miniprogram/shared/planEngine.js" "$ROOT/cloudfunctions/planAllocate/planEngine.js"
echo "Cloud function package synchronized from shared rule engine."
