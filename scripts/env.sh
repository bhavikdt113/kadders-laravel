#!/bin/bash
set -e

sudo chown -R ec2-user:ec2-user /var/www/html

APP_DIR="/var/www/html"
ENV_FILE="$APP_DIR/.env"

rm -f $ENV_FILE

echo "Fetching plain parameters from SSM..."

aws ssm get-parameters-by-path \
  --path "/StKadders/" \
  --recursive \
  --query "Parameters[*].[Name,Value]" \
  --output text | while read name value; do
    key=$(basename $name)
    echo "$key=$value" >> $ENV_FILE
done

chown ec2-user:ec2-user $ENV_FILE
chmod 600 $ENV_FILE

echo ".env file created successfully!"
