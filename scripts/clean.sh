#!/bin/bash
set -e

echo "Cleaning old deployment..."
sudo chown -R ec2-user:ec2-user /var/www/html
rm -rf /var/www/html/*
rm -rf /var/www/html/.*
