#!/bin/bash
set -e

cd /var/www/html

echo "Running Laravel commands..."

php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear
php artisan migrate

echo "Deployment completed successfully!"
