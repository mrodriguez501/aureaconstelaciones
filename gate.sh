#!/usr/bin/env bash
# aurea — toggle the pre-launch password gate on/off.
#
# Usage:
#   ./gate.sh on        turn the gate ON  (site asks for a password)
#   ./gate.sh off        turn the gate OFF (site is public/normal)
#   ./gate.sh            show current status + this help text
#
# This just flips one flag inside gate.js. Remember to commit and push
# (or deploy) after changing it, or the live site won't change.
set -euo pipefail

cd "$(dirname "$0")"

GATE_FILE="gate.js"

if [ ! -f "$GATE_FILE" ]; then
  echo "Can't find $GATE_FILE in $(pwd) — run this script from the site's folder."
  exit 1
fi

current_status() {
  if grep -q "const GATE_ENABLED = true;" "$GATE_FILE"; then
    echo "on"
  elif grep -q "const GATE_ENABLED = false;" "$GATE_FILE"; then
    echo "off"
  else
    echo "unknown"
  fi
}

set_status() {
  local target="$1"
  if [ "$target" = "on" ]; then
    sed -i '' 's/const GATE_ENABLED = .*/const GATE_ENABLED = true;/' "$GATE_FILE"
  else
    sed -i '' 's/const GATE_ENABLED = .*/const GATE_ENABLED = false;/' "$GATE_FILE"
  fi
}

print_help() {
  echo "Password gate is currently: $(current_status | tr '[:lower:]' '[:upper:]')"
  echo ""
  echo "Usage:"
  echo "  ./gate.sh on     turn the gate ON  (visitors must enter the password)"
  echo "  ./gate.sh off    turn the gate OFF (site is public/normal)"
  echo "  ./gate.sh        show this status + help (no changes made)"
  echo ""
  echo "After changing it, commit and push so the live site updates:"
  echo "  git add gate.js && git commit -m 'Toggle password gate' && git push"
}

case "${1:-}" in
  on)
    set_status on
    echo "Password gate turned ON."
    echo "Don't forget: git add gate.js && git commit -m 'Turn gate on' && git push"
    ;;
  off)
    set_status off
    echo "Password gate turned OFF."
    echo "Don't forget: git add gate.js && git commit -m 'Turn gate off' && git push"
    ;;
  ""|status)
    print_help
    ;;
  *)
    echo "Unknown option: $1"
    echo ""
    print_help
    exit 1
    ;;
esac
