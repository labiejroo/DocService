#!/bin/sh
BACKEND_URL="${BACKEND_URL:-http://backend:3000}"
# Prefer IPv4 nameserver; wrap IPv6 in brackets for nginx
NAMESERVER=$(awk '/^nameserver/ && $2 !~ /:/{print $2; exit}' /etc/resolv.conf)
if [ -z "$NAMESERVER" ]; then
    NAMESERVER=$(awk '/^nameserver/{print "["$2"]"; exit}' /etc/resolv.conf)
fi
export BACKEND_URL NAMESERVER
envsubst '${BACKEND_URL} ${NAMESERVER}' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf
exec nginx -g "daemon off;"
