#!/usr/bin/env zsh
set -euo pipefail

# Sail NSH — Run or test on a connected Android device or emulator.
# Usage:
#   ./scripts/run-android.sh                # nsh run --target android
#   ./scripts/run-android.sh test           # nsh test --target android
#   ./scripts/run-android.sh --dry-run      # print detected device serial
#
# Optional override: ANDROID_SERIAL

MODE="run"
DRY_RUN=0
EXTRA_ARGS=()

for arg in "$@"; do
  case "$arg" in
    test)
      MODE="test"
      ;;
    --dry-run)
      DRY_RUN=1
      ;;
    *)
      EXTRA_ARGS+=("$arg")
      ;;
  esac
done

ADB=$(command -v adb || echo "${ANDROID_HOME:-$HOME/Library/Android/sdk}/platform-tools/adb")
if [[ ! -x "$ADB" ]]; then
  echo "Error: adb not found. Ensure Android SDK platform-tools is installed and ANDROID_HOME is set." >&2
  exit 1
fi

SERIAL="${ANDROID_SERIAL:-}"
if [[ -z "$SERIAL" ]]; then
  SERIAL=$("$ADB" devices 2>/dev/null | awk 'NR>1 && $2=="device" { print $1; exit }')
fi
if [[ -z "$SERIAL" ]]; then
  echo "Error: No online Android device or emulator found. Enable USB Debugging and check: adb devices" >&2
  exit 1
fi

echo "→ Android device: $SERIAL"

if (( DRY_RUN )); then
  exit 0
fi

exec nsh "$MODE" docs --target android --device "$SERIAL" "${EXTRA_ARGS[@]}"
