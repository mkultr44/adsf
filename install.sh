#!/bin/bash
# One-Stop Deployment Script for Aral Admin Panel
# Run this on the Debian server: sudo ./install.sh

set -e

DOMAIN="admin.aralbruehl.de"
PORT=3000
APP_DIR=$(pwd)
APP_NAME="aral-admin"

echo "=================================================="
echo " Starting Installation for $DOMAIN"
echo "=================================================="

# Check for root
if [ "$EUID" -ne 0 ]; then
  echo "Please run this script as root (e.g., sudo ./install.sh)"
  exit 1
fi

echo "[1/6] Checking Dependencies..."
if ! command -v curl &> /dev/null; then
    apt-get update && apt-get install -y curl
fi

if ! command -v node &> /dev/null; then
    echo "Node.js not found. Installing Node.js 20.x..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt-get install -y nodejs
fi

if ! command -v pm2 &> /dev/null; then
    echo "PM2 not found. Installing globally..."
    npm install -g pm2
fi

if ! command -v nginx &> /dev/null; then
    echo "Nginx not found. Installing..."
    apt-get update && apt-get install -y nginx
fi

if ! command -v certbot &> /dev/null; then
    echo "Certbot not found. Installing..."
    apt-get update && apt-get install -y certbot python3-certbot-nginx
fi

echo "[2/6] Building Next.js App..."
cd "$APP_DIR"
echo "Installing NPM packages..."
npm install

echo "Preparing Database (SQLite)..."
npx prisma db push --skip-generate
npx prisma generate

echo "Building project..."
npm run build

echo "[3/6] Configuring PM2 Service..."
# Stop if already running to prevent conflicts
pm2 stop "$APP_NAME" 2>/dev/null || true
pm2 delete "$APP_NAME" 2>/dev/null || true

# Start the application on the defined port
PORT=$PORT pm2 start npm --name "$APP_NAME" -- start

# Save PM2 process list and configure to start on boot
pm2 save
pm2 startup systemd -u root --hp /root || true

echo "[4/6] Configuring Nginx Reverse Proxy..."
NGINX_CONF="/etc/nginx/sites-available/$DOMAIN"

cat <<EOF > "$NGINX_CONF"
server {
    listen 80;
    server_name $DOMAIN;

    location / {
        proxy_pass http://localhost:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

# Enable the configuration by symlinking to sites-enabled
if [ ! -f "/etc/nginx/sites-enabled/$DOMAIN" ]; then
    ln -s "$NGINX_CONF" /etc/nginx/sites-enabled/
fi

# Test Nginx configuration and reload
nginx -t
systemctl reload nginx

echo "[5/6] Securing with Certbot (SSL)..."
echo "Requesting SSL Certificate for $DOMAIN..."
# We will run this non-interactively if possible, or you can run it manually.
# For unattended: certbot --nginx -d $DOMAIN --non-interactive --agree-tos -m dummy@domain.com
certbot --nginx -d "$DOMAIN" --non-interactive --register-unsafely-without-email --agree-tos || echo "Certbot auto-configuration failed. Please run 'sudo certbot --nginx -d $DOMAIN' manually."

echo "=================================================="
echo " Installation Complete!"
echo " The application is now running via PM2."
echo " Access the admin panel at: https://$DOMAIN"
echo " Initial Login Credentials:"
echo "   User: vt"
echo "   Pass: Kraftstoff102"
echo "=================================================="

exit 0
