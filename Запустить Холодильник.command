#!/bin/zsh
# Двойной клик — запускает приложение и открывает его в браузере.
# Чтобы остановить, просто закрой это окно Терминала.

cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
[ -s "$HOME/.nvm/nvm.sh" ] && . "$HOME/.nvm/nvm.sh"

PORT=5173
LOCAL="http://localhost:$PORT"
IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)

clear 2>/dev/null
echo "🧊  Холодильник"
echo

if ! command -v npm >/dev/null 2>&1; then
  echo "❌ Не найден Node.js. Установи его: https://nodejs.org (кнопка LTS), потом запусти снова."
  read -k1 "?Нажми любую клавишу, чтобы закрыть…"
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "⏳ Первый запуск: ставлю зависимости (минута-две)…"
  npm install --no-fund --no-audit >/dev/null 2>&1 || { echo "❌ npm install не удался"; read -k1; exit 1; }
fi

SERVER_PID=""
if lsof -nP -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  echo "✅ Сервер уже запущен"
else
  echo "⏳ Запускаю…"
  npm run dev -- --port $PORT --strictPort > .dev.log 2>&1 &
  SERVER_PID=$!
  trap '[ -n "$SERVER_PID" ] && pkill -P $SERVER_PID 2>/dev/null; kill $SERVER_PID 2>/dev/null' EXIT HUP INT TERM
  for i in {1..60}; do
    curl -s -o /dev/null "$LOCAL" && break
    if ! kill -0 $SERVER_PID 2>/dev/null; then
      echo "❌ Сервер не запустился. Подробности:"; tail -20 .dev.log; read -k1; exit 1
    fi
    sleep 0.5
  done
  echo "✅ Готово"
fi

[ -z "$NO_OPEN" ] && open "$LOCAL"

echo
echo "💻 На этом Mac:  $LOCAL   (уже открыто в браузере)"
if [ -n "$IP" ]; then
  PHONE="http://$IP:$PORT"
  echo "$PHONE" | pbcopy
  echo "📱 На телефоне:  $PHONE   (ссылка скопирована)"
  echo
  echo "Наведи камеру iPhone на код — телефон должен быть в той же Wi‑Fi сети:"
  node scripts/show-qr.mjs "$PHONE"
else
  echo "📱 Mac не подключён к Wi‑Fi — с телефона открыть не получится."
fi

if [ -n "$SERVER_PID" ]; then
  echo "Чтобы остановить приложение, закрой это окно."
  wait $SERVER_PID
else
  echo "Это окно можно закрыть — сервер работает в другом окне."
fi
