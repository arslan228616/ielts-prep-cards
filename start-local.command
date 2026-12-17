#!/bin/sh
PROJECT_ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
exec "${PROJECT_ROOT}/start-local.sh"
