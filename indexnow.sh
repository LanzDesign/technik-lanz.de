#!/bin/bash
# Meldet alle URLs aus der Sitemap an IndexNow (Bing, Yandex u. a.). Erst NACH dem Deployment ausführen:
# die Key-Datei muss unter https://technik-lanz.de/<key>.txt erreichbar sein.
set -e
cd "$(dirname "$0")"
KEY_FILE=$(grep -lE '^[0-9a-f]{32}$' public/*.txt | head -1)
KEY=$(cat "$KEY_FILE")
HOST=technik-lanz.de
curl -sf "https://$HOST/$(basename "$KEY_FILE")" | grep -qx "$KEY" || { echo "Key-Datei nicht live erreichbar, Abbruch"; exit 1; }
URLS=$(curl -sf "https://$HOST/sitemap.xml" | grep -o '<loc>[^<]*</loc>' | sed 's/<[^>]*>//g' | sed 's/.*/"&"/' | paste -sd,)
curl -s -o /dev/null -w "IndexNow Antwortcode: %{http_code}\n" -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d "{\"host\":\"$HOST\",\"key\":\"$KEY\",\"keyLocation\":\"https://$HOST/$(basename "$KEY_FILE")\",\"urlList\":[$URLS]}"
