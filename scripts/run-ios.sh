#!/usr/bin/env zsh
set -euo pipefail

# Sail NSH — Run or test on a paired physical iOS device without manual signing flags.
# Usage:
#   ./scripts/run-ios.sh                # nsh run --target ios on paired device
#   ./scripts/run-ios.sh test           # nsh test --target ios on paired device
#   ./scripts/run-ios.sh --dry-run      # print detected device, identity, and profile
#
# Optional overrides: IOS_DEVICE, IOS_SIGN, IOS_PROFILE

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

# 1. Detect paired iOS device UUID
DEVICE="${IOS_DEVICE:-}"
if [[ -z "$DEVICE" ]]; then
  DEVICE=$(xcrun devicectl list devices 2>/dev/null \
    | awk '/available \(paired\)/ { for (i=1; i<=NF; i++) if ($i ~ /^[0-9A-Fa-f]{8}-[0-9A-Fa-f-]{27}$/) { print $i; exit } }')
fi
if [[ -z "$DEVICE" ]]; then
  echo "Error: No paired & available iOS device found. Unlock your iPhone and verify with: xcrun devicectl list devices" >&2
  exit 1
fi

# 2. Detect Apple Development signing identity SHA-1
SIGN="${IOS_SIGN:-}"
if [[ -z "$SIGN" ]]; then
  SIGN=$(security find-identity -v -p codesigning 2>/dev/null \
    | awk '/Apple Development:/ { print $2; exit }')
fi
if [[ -z "$SIGN" ]]; then
  echo "Error: No 'Apple Development' signing identity found in keychain." >&2
  exit 1
fi

# 3. Detect newest provisioning profile
PROFILE="${IOS_PROFILE:-}"
if [[ -z "$PROFILE" ]]; then
  PROFILES=(
    ~/Library/Developer/Xcode/UserData/Provisioning\ Profiles/*.mobileprovision(N.om)
    ~/Library/MobileDevice/Provisioning\ Profiles/*.mobileprovision(N.om)
  )
  if (( ${#PROFILES[@]} > 0 )); then
    PROFILE="${PROFILES[1]}"
  fi
fi
if [[ -z "$PROFILE" || ! -f "$PROFILE" ]]; then
  echo "Error: No .mobileprovision file found. Open Xcode once to refresh your development profile." >&2
  exit 1
fi

echo "→ Device:  $DEVICE"
echo "→ Sign:    $SIGN"
echo "→ Profile: $PROFILE"

if (( DRY_RUN )); then
  exit 0
fi

exec nsh "$MODE" docs --target ios \
  --device "$DEVICE" \
  --sign "$SIGN" \
  --profile "$PROFILE" \
  "${EXTRA_ARGS[@]}"
