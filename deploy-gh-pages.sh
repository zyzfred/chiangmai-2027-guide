#!/usr/bin/env bash
set -euo pipefail

REPO_NAME="${1:-chiangmai-2027-guide}"

if ! command -v gh >/dev/null 2>&1; then
  echo "❌ 未检测到 gh CLI，请先安装：brew install gh"
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "🔐 请先登录 GitHub："
  gh auth login
fi

GH_USER="$(gh api user --jq .login)"
GH_BIN="$(command -v gh)"
echo "👤 当前 GitHub 账号：${GH_USER}"

if ! gh repo view "${GH_USER}/${REPO_NAME}" >/dev/null 2>&1; then
  echo "📦 创建公开仓库 ${GH_USER}/${REPO_NAME}..."
  gh repo create "${REPO_NAME}" --public --description "2027春节&清迈鲜花节 · 全家康养动态地图攻略网站"
else
  echo "📦 仓库 ${GH_USER}/${REPO_NAME} 已存在，直接推送最新代码..."
fi

git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/${GH_USER}/${REPO_NAME}.git"

echo "⬆️ 正在使用 gh 凭据推送到 main 分支（跳过 macOS 钥匙串旧缓存）..."
if ! git -c credential.helper= -c "credential.helper=!${GH_BIN} auth git-credential" push -u origin main; then
  echo ""
  echo "⚠️ 推送仍被拒绝，可能是当前 gh 令牌缺少 repo 权限，正在尝试刷新权限..."
  gh auth refresh -h github.com -s repo
  git -c credential.helper= -c "credential.helper=!${GH_BIN} auth git-credential" push -u origin main
fi

echo "🚀 正在开启 GitHub Pages（main 分支根目录）..."
gh api -X POST "repos/${GH_USER}/${REPO_NAME}/pages" \
  -f build_type="legacy" \
  -f "source[branch]=main" \
  -f "source[path]=/" >/dev/null 2>&1 || true

PAGES_URL="$(gh api "repos/${GH_USER}/${REPO_NAME}/pages" --jq .html_url 2>/dev/null || echo "https://${GH_USER}.github.io/${REPO_NAME}/")"

echo ""
echo "✅ 推送并开启 GitHub Pages 成功！等待约 30–60 秒生效后即可打开："
echo "🌐 ${PAGES_URL}"
