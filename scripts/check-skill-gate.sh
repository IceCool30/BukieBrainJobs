#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

required=(
  mr-solomon-nine-command-engineering-loop
  mr-solomon-natural-voice
  bukiebrainjobs-content-style
  bukiebrainjobs-outlier-design-system
  bukiebrainjobs-experience-standards
  gemini-frontend-design
  shadcn
  emil-design-eng
  web-design-guidelines
  agent-skills-test-driven-development
  human-production-engineering
)

# Mentions in installation notes must not satisfy the declaration.
check_gate() {
  local file=$1
  [[ -f "$file" ]] || { echo "MISSING FILE: $file"; return 1; }
  awk -v names="${required[*]}" '
    BEGIN { count = split(names, skills); for (i=1; i<=count; i++) expected[skills[i]]=1 }
    { sub(/\r$/, "") }
    /^SKILL GATE$/ { opened++; active=1; next }
    /^GATE PASSED$/ { if (active) closed++; active=0; next }
    active {
      name=$2; sub(/:$/, "", name)
      if ($0 !~ /^- [a-z0-9-]+: (APPLIED|OUT OF SCOPE \([^()]*[^()[:space:]][^()]*\))$/ || !expected[name] || seen[name]++) {
        print FILENAME ": invalid or duplicate entry: " $0; bad=1
      }
    }
    END {
      if (opened != 1 || closed != 1) { print FILENAME ": expected one complete SKILL GATE"; bad=1 }
      for (i=1; i<=count; i++) if (!seen[skills[i]]) { print FILENAME ": missing " skills[i]; bad=1 }
      exit bad
    }
  ' "$file"
}

for skill in "${required[@]}"; do
  path=".agents/skills/$skill/SKILL.md"
  if [[ ! -s "$path" ]] || ! grep -Eq "^name: $skill[[:space:]]*$" "$path"; then
    echo "Missing or misnamed skill: $path"
    exit 1
  fi
done

for file in AGENTS.md CLAUDE.md .clinerules; do
  check_gate "$file"
done
for file in ../.clinerules ../.claude/CLAUDE.md; do
  if [[ -f "$file" ]]; then check_gate "$file"; fi
done

echo "PASS: ${#required[@]} mandatory skills verified in the project and gate declarations."
