#!/bin/bash
set -e
cd /var/www/html
sudo chown -R ec2-user:ec2-user /var/www/html

echo "Installing dependencies..."
composer install --no-dev --optimize-autoloader

if [ -f "package.json" ]; then
  npm install --production
  npm run build || echo "Skipping build (no script)"
fi

echo "Setting permissions..."
sudo chmod -R 775 storage bootstrap/cache
