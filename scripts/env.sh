#!/bin/bash
set -e

APP_DIR="/var/www/html"
ENV_FILE="$APP_DIR/.env"

sudo chown -R ec2-user:ec2-user $APP_DIR

# Ensure .env exists before we try to chown
: > $ENV_FILE

echo "Fetching plain parameters from SSM..."

PARAMS=$(aws ssm get-parameters-by-path \
  --path "/StKadders/" \
  --recursive \
  --query "Parameters[*].[Name,Value]" \
  --output text)

if [ -z "$PARAMS" ]; then
  echo "⚠️ No parameters found in SSM at /StKadders/"
else
  echo "$PARAMS" | while read name value; do
    key=$(basename $name)
    echo "$key=$value" >> $ENV_FILE
  done
fi

sudo chown ec2-user:ec2-user $ENV_FILE
sudo chmod 600 $ENV_FILE

echo ".env file created successfully at $ENV_FILE"
