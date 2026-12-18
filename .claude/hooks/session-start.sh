#!/bin/bash
# Installs the "directing-stickman-videos" Claude Code skill
# (https://github.com/doorlessai/stickman-video-director) into ~/.claude/skills
# at the start of each Claude Code cloud session.
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

# Pinned upstream commit. Change it to update the skill.
SKILL_REPO="https://github.com/doorlessai/stickman-video-director"
SKILL_COMMIT="8830d6d0a7372e00a848d8fb5939072a97307e1f"
SKILL_NAME="directing-stickman-videos"
SKILL_DIR="$HOME/.claude/skills/$SKILL_NAME"
STAMP="$SKILL_DIR/.session-start.sha256"

# Skip when this exact version is already installed (hash of this script,
# which holds the pinned commit, plus the skill's npm lockfile).
if [ -f "$SKILL_DIR/SKILL.md" ] && sha256sum --check --status "$STAMP" 2>/dev/null; then
  exit 0
fi

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# Fetch only the skill folder at the pinned commit (skips the README showcase videos).
git -C "$tmp" init -q src
git -C "$tmp/src" remote add origin "$SKILL_REPO"
git -C "$tmp/src" sparse-checkout set "skills/$SKILL_NAME"
GIT_LFS_SKIP_SMUDGE=1 git -C "$tmp/src" fetch -q --depth 1 origin "$SKILL_COMMIT"
git -C "$tmp/src" checkout -q FETCH_HEAD

rm -rf "$SKILL_DIR"
mkdir -p "$HOME/.claude/skills"
mv "$tmp/src/skills/$SKILL_NAME" "$SKILL_DIR"

# Runtime dependencies (sharp, @napi-rs/canvas). ffmpeg/node come with the image.
(cd "$SKILL_DIR" && npm install --no-audit --no-fund --loglevel=error)

sha256sum "$(realpath "$0")" "$SKILL_DIR/package-lock.json" > "$STAMP"
