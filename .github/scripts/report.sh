#!/usr/bin/env bash
# Posts one build-log line back to Studio. Never fails the build.
set -u
STAGE="${1:-building}"
STATUS="${2:-running}"
MESSAGE="${3:-}"
ARTIFACT_URL="${4:-}"

if [ -z "${CALLBACK_URL:-}" ] || [ -z "${BUILD_ID:-}" ]; then
  echo "[studio] $STAGE: $MESSAGE"
  exit 0
fi

echo "[studio] $STAGE: $MESSAGE"

PAYLOAD=$(BUILD_ID="$BUILD_ID" TOKEN="${CALLBACK_TOKEN:-}" STAGE="$STAGE" STATUS="$STATUS" MESSAGE="$MESSAGE" \
  ARTIFACT_URL="$ARTIFACT_URL" \
  RUN_ID="${GITHUB_RUN_ID:-}" REPO="${GITHUB_REPOSITORY:-}" SERVER="${GITHUB_SERVER_URL:-}" \
  node -e '
    // Keys must match the callback route schema exactly (snake_case).
    const o = {
      build_id: process.env.BUILD_ID,
      token: process.env.TOKEN,
      stage: process.env.STAGE,
      status: process.env.STATUS,
    };
    if (process.env.MESSAGE) o.message = process.env.MESSAGE;
    if (process.env.STATUS === "failed") o.level = "error";
    else if (process.env.STAGE === "completed") o.level = "success";
    if (process.env.RUN_ID) o.workflow_run_id = process.env.RUN_ID;
    if (process.env.SERVER && process.env.REPO && process.env.RUN_ID) {
      o.workflow_url = process.env.SERVER + "/" + process.env.REPO + "/actions/runs/" + process.env.RUN_ID;
    }
    if (process.env.ARTIFACT_URL) o.download_url = process.env.ARTIFACT_URL;
    process.stdout.write(JSON.stringify(o));
  ')

curl -fsS --max-time 20 -X POST "$CALLBACK_URL" \
  -H "Content-Type: application/json" \
  -d "$PAYLOAD" >/dev/null 2>&1 || echo "[studio] callback failed (build continues)"

exit 0
