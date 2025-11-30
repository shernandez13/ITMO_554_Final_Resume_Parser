#!/usr/bin/env bash
# Grad 554 wrapper – will eventually call the Python boto3 script.
set -euo pipefail
python3 "$(dirname "$0")/infra_main.py"
