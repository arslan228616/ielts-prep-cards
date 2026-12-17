#!/bin/sh
set -eu

SCRIPT_DIR=$(dirname -- "$0")
if ! PROJECT_ROOT=$(CDPATH= cd -- "${SCRIPT_DIR}" 2>/dev/null && pwd); then
  echo "macOS заблокировал доступ Terminal к папке проекта."
  echo "Запусти копию из a folder outside ~/Documents, вне папки Documents."
  echo "Или разреши Terminal доступ к Documents в настройках Files and Folders."
  exit 1
fi
IELTS_PORT=${IELTS_PORT:-4173}

if command -v python3 >/dev/null 2>&1; then
  PYTHON_BIN=$(command -v python3)
elif command -v python >/dev/null 2>&1; then
  PYTHON_BIN=$(command -v python)
else
  echo "Не найден Python 3. Установи Python 3 и запусти скрипт снова."
  exit 1
fi

LOCAL_URL="http://127.0.0.1:${IELTS_PORT}/?v=14#home"
echo "IELTS Mini Prep запущен: ${LOCAL_URL}"
echo "Чтобы остановить сервер, нажми Ctrl+C в этом окне."

if [ "${IELTS_OPEN:-1}" = "1" ] && command -v open >/dev/null 2>&1; then
  open "${LOCAL_URL}" >/dev/null 2>&1 || true
fi

exec "${PYTHON_BIN}" -m http.server "${IELTS_PORT}" --bind 127.0.0.1 --directory "${PROJECT_ROOT}/dist"
