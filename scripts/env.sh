#!/bin/bash
set -e

APP_DIR="/var/www/html"
ENV_FILE="$APP_DIR/.env"

sudo chown -R ec2-user:ec2-user $APP_DIR

echo "Fetching .env contents from SSM parameter PSKaddersStaging..."

# Fetch the parameter value only (not metadata)
aws ssm get-parameter \
  --name "PSKaddersStaging" \
  --region ap-south-1 \
  --query "Parameter.Value" \
  --output text > "$ENV_FILE"

# Fix ownership & permissions
sudo chown ec2-user:ec2-user "$ENV_FILE"
sudo chmod 600 "$ENV_FILE"

echo ".env file created successfully at $ENV_FILE"
