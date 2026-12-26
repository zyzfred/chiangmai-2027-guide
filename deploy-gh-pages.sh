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
echo "👤 当前 GitHub 账号：${GH_USER}"

if gh repo view "${GH_USER}/${REPO_NAME}" >/dev/null 2>&1; then
  echo "📦 仓库 ${GH_USER}/${REPO_NAME} 已存在，直接推送更新..."
  git remote remove origin 2>/dev/null || true
  git remote add origin "https://github.com/${GH_USER}/${REPO_NAME}.git"
  git push -u origin main
else
  echo "📦 创建公开仓库 ${GH_USER}/${REPO_NAME} 并推送代码..."
  gh repo create "${REPO_NAME}" --public --source=. --remote=origin --push --description "2027春节&清迈鲜花节 · 全家康养动态地图攻略网站"
fi

echo "🚀 开启 GitHub Pages（main 分支根目录）..."
gh api -X POST "repos/${GH_USER}/${REPO_NAME}/pages" \
  -f build_type="legacy" \
  -f "source[branch]=main" \
  -f "source[path]=/" >/dev/null 2>&1 || true

echo ""
echo "✅ 发布已触发！等待约 30–60 秒即可在手机/电脑免梯子访问："
echo "🌐 https://${GH_USER}.github.io/${REPO_NAME}/"
