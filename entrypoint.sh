#!/bin/sh
set -e

if [ "$#" -eq 0 ]; then
  export NOME="visitante"
  set -- npm start
elif [ "$1" = "npm" ] || [ "$1" = "node" ]; then
  export NOME="visitante"
else
  export NOME="$1"
  shift

  if [ "$#" -eq 0 ]; then
    set -- npm start
  fi
fi

exec "$@"
