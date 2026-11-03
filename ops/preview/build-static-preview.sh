#!/usr/bin/env bash
set -euo pipefail

# Build only the public design preview from an immutable Git revision.
# Never copy environment files, application backends or the source working tree.
source_repo=${1:?Usage: bash build-static-preview.sh SOURCE_REPO COMMIT}
revision=${2:?An explicit source revision is required}
templates_dir="$(cd "$(dirname "$0")" && pwd)/static-shell"
source_commit=$(git -C "$source_repo" rev-parse --verify "${revision}^{commit}")
build_dir=$(mktemp -d /private/tmp/offgluten-static-preview-XXXXXX)

git -C "$source_repo" archive "$source_commit" \
  src/app/preview src/components/site src/app/globals.css \
  public/brand package.json package-lock.json tsconfig.json \
  | tar -x -C "$build_dir"
while IFS= read -r -d '' template_file; do
  relative_path=${template_file#"$templates_dir/"}
  output_path="$build_dir/${relative_path%.template}"
  mkdir -p "$(dirname "$output_path")"
  cp "$template_file" "$output_path"
done < <(find "$templates_dir" -type f -print0)
if [ ! -d "$source_repo/node_modules" ]; then
  printf 'Install the source checkout dependencies before building.\n' >&2
  exit 1
fi
ln -s "$source_repo/node_modules" "$build_dir/node_modules"
(cd "$build_dir" && npm run build)
COPYFILE_DISABLE=1 tar -czf "$build_dir/preview-${source_commit:0:7}.tar.gz" -C "$build_dir/out" .
printf '\nSource commit: %s\nBuild directory: %s\nArchive: %s\n' \
  "$source_commit" "$build_dir" "$build_dir/preview-${source_commit:0:7}.tar.gz"
