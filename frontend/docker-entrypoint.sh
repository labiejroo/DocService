#!/bin/sh
BACKEND_URL="${BACKEND_URL:-http://backend:3000}"
NAMESERVER=$(awk '/^nameserver/{print $2; exit}' /etc/resolv.conf)
export BACKEND_URL NAMESERVER
envsubst '${BACKEND_URL} ${NAMESERVER}' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf
exec nginx -g "daemon off;"
