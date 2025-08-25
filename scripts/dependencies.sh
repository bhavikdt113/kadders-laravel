#!/bin/bash
set -e
cd /var/www/html
sudo chown -R ec2-user:ec2-user /var/www/html

echo "Installing composer dependencies..."
composer install

echo "Installing node dependencies and build..."
npm install
npm run build

echo "Setting permissions..."
sudo chmod -R 777 storage/logs/ storage/framework/ bootstrap/cache/
