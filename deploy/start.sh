#!/bin/sh
set -eu
echo 'Listen 10000' > /etc/apache2/ports.conf
if [ "${DB_SETUP:-0}" = 1 ]; then
    php /var/www/server/setup.php
fi
exec apache2-foreground
