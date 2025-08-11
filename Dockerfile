FROM php:8.3-apache

# Enable Apache rewrite module
RUN a2enmod rewrite

# Install system dependencies
RUN apt-get update && apt-get install -y \
    git curl zip unzip libonig-dev libzip-dev nodejs npm \
    && docker-php-ext-install pdo_mysql mbstring zip exif pcntl \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Set working directory
WORKDIR /var/www/html

# Copy apache virtual host config
COPY apache/kadders.conf /etc/apache2/sites-available/kadders.conf
RUN a2ensite kadders.conf && a2dissite 000-default.conf && a2enmod proxy && a2enmod proxy_http


# Copy source code
COPY . /var/www/html

# Install Laravel dependencies
RUN composer install

# Install and build frontend (React)
RUN npm install && npm run build

# Permissions
RUN chown -R www-data:www-data /var/www/html

EXPOSE 80
