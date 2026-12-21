#!/bin/sh
# Usage: install as .git/hooks/prepare-commit-msg and commit-msg
msg="$1"
[ -f "$msg" ] || exit 0
tmp="$(mktemp)"
perl -0pe 's/\n+Co-authored-by: (?:Grok Build|Cursor) <cursoragent\@cursor.com>\n*/\n/g; s/\n+Made-with: Cursor\n*/\n/g; s/\n+\z/\n/' "$msg" > "$tmp" && mv "$tmp" "$msg"
