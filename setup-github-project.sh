#!/usr/bin/env bash
# Creates a GitHub Project for Trip Planner, adds every open issue from the repo,
# sets each issue's Status to Todo, and fills in Start date and Target date
# based on its weekly milestone.
#
# Usage (run from inside your cloned repo folder, after setup-github-issues.sh):
#   chmod +x setup-github-project.sh
#   ./setup-github-project.sh
#
# Run this script ONCE. Running it again creates a second project.
#
# Note: GitHub's CLI cannot create project views, so after this script finishes you
# switch the layout to Board and add a Roadmap view in the browser (2 minutes).

set -u

if ! command -v gh >/dev/null 2>&1; then
  echo "GitHub CLI (gh) is not installed. Install it from https://cli.github.com and try again."
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "You are not logged in. Run: gh auth login"
  exit 1
fi

REPO="${REPO:-$(gh repo view --json nameWithOwner -q .nameWithOwner 2>/dev/null)}"
if [ -z "$REPO" ]; then
  echo "Could not detect the repo. Run this inside your cloned repo, or set REPO=owner/name."
  exit 1
fi
OWNER="${OWNER:-${REPO%%/*}}"
TITLE="${TITLE:-Trip Planner}"

echo "Repo:    $REPO"
echo "Project: $TITLE (owner: $OWNER)"
echo

# Projects need an extra permission (scope) on your login.
if ! gh project list --owner "$OWNER" --limit 1 >/dev/null 2>&1; then
  echo "Your GitHub login needs project permission. Run this, then run the script again:"
  echo "  gh auth refresh -s project"
  exit 1
fi

# ---------- Create the project ----------
echo "Creating the project..."
NUM=$(gh project create --owner "$OWNER" --title "$TITLE" --format json -q '.number' </dev/null)
if [ -z "$NUM" ]; then
  echo "Could not create the project. Check that you have permission on $OWNER."
  exit 1
fi
PROJ_ID=$(gh project view "$NUM" --owner "$OWNER" --format json -q '.id' </dev/null)
PROJ_URL=$(gh project view "$NUM" --owner "$OWNER" --format json -q '.url' </dev/null)
echo "  created project #$NUM"

gh project link "$NUM" --owner "$OWNER" --repo "$REPO" </dev/null >/dev/null 2>&1 \
  || echo "  (could not link the project to the repo, skipping)"

# ---------- Date fields ----------
echo "Adding date fields..."
gh project field-create "$NUM" --owner "$OWNER" --name "Start date" --data-type DATE </dev/null >/dev/null 2>&1
gh project field-create "$NUM" --owner "$OWNER" --name "Target date" --data-type DATE </dev/null >/dev/null 2>&1

FIELDS_JSON_QUERY() { gh project field-list "$NUM" --owner "$OWNER" --format json -q "$1" </dev/null; }
START_ID=$(FIELDS_JSON_QUERY '.fields[] | select(.name=="Start date") | .id')
TARGET_ID=$(FIELDS_JSON_QUERY '.fields[] | select(.name=="Target date") | .id')
STATUS_ID=$(FIELDS_JSON_QUERY '.fields[] | select(.name=="Status") | .id')
TODO_ID=$(FIELDS_JSON_QUERY '.fields[] | select(.name=="Status") | .options[] | select(.name=="Todo") | .id')

if [ -z "$START_ID" ] || [ -z "$TARGET_ID" ]; then
  echo "  Could not read the date field IDs. Issues will still be added, but without dates."
fi

# ---------- Add issues ----------
echo "Adding issues..."
LIST=$(gh issue list --repo "$REPO" --state open --limit 200 --json url,milestone \
  -q '.[] | [.url, (.milestone.title // "")] | @tsv' </dev/null)

if [ -z "$LIST" ]; then
  echo "No open issues found in $REPO. Run setup-github-issues.sh first."
  exit 1
fi

COUNT=0
while IFS=$'\t' read -r URL MS; do
  [ -z "$URL" ] && continue

  ITEM=$(gh project item-add "$NUM" --owner "$OWNER" --url "$URL" --format json -q '.id' </dev/null)
  if [ -z "$ITEM" ]; then
    echo "  FAILED to add: $URL"
    continue
  fi

  S=""; T=""
  case "$MS" in
    "Week 1"*) S="2026-11-17"; T="2026-11-23" ;;
    "Week 2"*) S="2026-11-24"; T="2026-11-30" ;;
    "Week 3"*) S="2026-12-01"; T="2026-12-07" ;;
    "Week 4"*) S="2026-12-08"; T="2026-12-14" ;;
  esac

  if [ -n "$S" ] && [ -n "$START_ID" ]; then
    gh project item-edit --id "$ITEM" --project-id "$PROJ_ID" --field-id "$START_ID" --date "$S" </dev/null >/dev/null 2>&1
    gh project item-edit --id "$ITEM" --project-id "$PROJ_ID" --field-id "$TARGET_ID" --date "$T" </dev/null >/dev/null 2>&1
  fi

  if [ -n "$STATUS_ID" ] && [ -n "$TODO_ID" ]; then
    gh project item-edit --id "$ITEM" --project-id "$PROJ_ID" --field-id "$STATUS_ID" \
      --single-select-option-id "$TODO_ID" </dev/null >/dev/null 2>&1
  fi

  COUNT=$((COUNT + 1))
  echo "  added ($COUNT): $URL"
done <<< "$LIST"

echo
echo "Done. Added $COUNT issues."
echo "Open your project: $PROJ_URL"
echo
echo "Last step in the browser:"
echo "  1. Click the view tab at the top (View 1), open the menu, and choose Layout > Board."
echo "  2. Click + New view, choose Roadmap, and set it to use Start date and Target date."
