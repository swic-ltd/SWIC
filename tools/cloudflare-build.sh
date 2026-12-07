#!/bin/sh
# Cloudflare Pages 빌드 명령 (Cloudflare 설정: 빌드 명령 = sh tools/cloudflare-build.sh, 출력 폴더 = _site)
# 홈페이지 파일만 _site 폴더에 모아요. 빼는 기준은 GitHub 배포(.github/workflows/site.yml)와 같아요.
set -e
rm -rf _site
mkdir _site
for f in * .[!.]*; do
  case "$f" in
    .git|.github|_site|tools|README.md|CLAUDE.md) continue ;;
  esac
  if [ -e "$f" ]; then cp -R "$f" _site/; fi
done
echo "Cloudflare에 올릴 파일:"
ls -A _site
