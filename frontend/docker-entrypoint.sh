#!/bin/sh
# Substitute only BACKEND_URL — leaves nginx variables ($uri, $host, etc.) untouched
BACKEND_URL="${BACKEND_URL:-http://backend:3000}"
export BACKEND_URL
envsubst '${BACKEND_URL}' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf
exec nginx -g "daemon off;"
