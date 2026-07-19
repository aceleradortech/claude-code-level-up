#!/usr/bin/env bash
# Cria N git worktrees isolados, um por sessão paralela de Claude Code.
# Uso: ./setup-worktrees.sh <numero-de-sessoes> <prefixo-da-branch>
# Exemplo: ./setup-worktrees.sh 3 feature-checkout
#   -> cria ../feature-checkout-1, ../feature-checkout-2, ../feature-checkout-3
#      cada um numa branch própria, prontos pra abrir uma sessão de Claude
#      Code em cada pasta.

set -euo pipefail

COUNT="${1:?uso: ./setup-worktrees.sh <numero-de-sessoes> <prefixo-da-branch>}"
PREFIX="${2:?uso: ./setup-worktrees.sh <numero-de-sessoes> <prefixo-da-branch>}"

REPO_ROOT="$(git rev-parse --show-toplevel)"
PARENT_DIR="$(dirname "$REPO_ROOT")"

for i in $(seq 1 "$COUNT"); do
  BRANCH="${PREFIX}-${i}"
  WORKTREE_DIR="${PARENT_DIR}/${BRANCH}"

  if [ -d "$WORKTREE_DIR" ]; then
    echo "Pulando ${WORKTREE_DIR} (já existe)"
    continue
  fi

  git -C "$REPO_ROOT" worktree add -b "$BRANCH" "$WORKTREE_DIR"
  echo "Worktree pronto: ${WORKTREE_DIR} (branch ${BRANCH})"
done

echo ""
echo "Abra uma sessão de Claude Code em cada pasta listada acima."
echo "Cada sessão trabalha isolada — sem conflito de arquivo entre elas."

# TODO: se o seu projeto precisa de setup por worktree (ex: instalar
# dependências, copiar .env), adicione os comandos aqui dentro do loop.
