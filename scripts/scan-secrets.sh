#!/bin/sh
set -eu
command -v gitleaks >/dev/null || { echo 'Install Gitleaks 8.30.1 before committing.' >&2; exit 1; }
case "${1:-}" in
  staged) set -- --pre-commit --staged ;;
  history)
    test "$(git rev-parse --is-shallow-repository)" = false || { echo 'Full history required.' >&2; exit 1; }
    set -- '--log-opts=--full-history --diff-merges=first-parent HEAD' ;;
  *) echo 'Expected staged or history' >&2; exit 2 ;;
esac
# Do not consume repository allowlists, custom rules or inline exemptions.
policy=$(mktemp -d)
trap 'rm -f "$policy/default.toml" "$policy/empty"; rmdir "$policy"' EXIT
printf '[extend]\nuseDefault = true\n' > "$policy/default.toml"
: > "$policy/empty"
gitleaks git --no-banner --redact=100 --config "$policy/default.toml" \
  --ignore-gitleaks-allow --gitleaks-ignore-path "$policy/empty" "$@" .
