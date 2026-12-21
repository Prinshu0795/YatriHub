FROM php:8.4-apache
RUN apt-get update && apt-get install -y --no-install-recommends libpq-dev ca-certificates \
    && docker-php-ext-install pdo_mysql pdo_pgsql \
    && a2enmod rewrite headers \
    && cp "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini" \
    && printf 'expose_php=Off\nsession.gc_maxlifetime=7200\n' > "$PHP_INI_DIR/conf.d/yatrihub.ini"
COPY deploy/apache.conf /etc/apache2/sites-available/000-default.conf
COPY deploy/supabase-ca.crt /etc/yatrihub/supabase-ca.crt
ENV DB_CA=/etc/yatrihub/supabase-ca.crt
COPY server/ /var/www/server/
COPY public/api.php /var/www/html/api.php
COPY deploy/start.sh /usr/local/bin/yatri-start
EXPOSE 10000
CMD ["sh", "/usr/local/bin/yatri-start"]
