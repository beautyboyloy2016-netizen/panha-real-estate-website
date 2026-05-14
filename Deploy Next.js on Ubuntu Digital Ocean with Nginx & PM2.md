# Deploy Next.js on Ubuntu Digital Ocean with Nginx & PM2

## Prerequisites

- Digital Ocean Droplet (Ubuntu 22.04 or 24.04)
- Domain name pointed to your server IP
- SSH access to your server

---

## Step 1: Initial Server Setup

SSH into your server:

```bash
ssh root@your_server_ip
```

Update system packages:

```bash
apt update && apt upgrade -y
```

Create a non-root user (recommended):

```bash
adduser deploy
usermod -aG sudo deploy
su - deploy
```

---

## Step 2: Install Node.js 22

Install Node.js 22 using NodeSource:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
```

Verify installation:

```bash
node -v   # Should show v22.x.x
npm -v
```

---

## Step 3: Install PM2 Globally

```bash
sudo npm install -g pm2
```

Set PM2 to start on system boot:

```bash
pm2 startup systemd
```

Copy and run the command it outputs.

---

## Step 4: Clone and Setup Your Next.js App

Navigate to your preferred directory:

```bash
cd /var/www
sudo mkdir myapp
sudo chown deploy:deploy myapp
cd myapp
```

Clone your repository:

```bash
git clone https://github.com/yourusername/your-nextjs-app.git .
```

Install dependencies:

```bash
npm install
```

Build the Next.js app:

```bash
npm run build
```

---

## Step 5: Create PM2 Ecosystem File

Create `ecosystem.config.js` in your project root:

```javascript
module.exports = {
  apps: [
    {
      name: "nextjs-app",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      cwd: "/var/www/myapp",
      instances: "max",
      exec_mode: "cluster",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
```

Start the app with PM2:

```bash
pm2 start ecosystem.config.js
```

Save the PM2 process list:

```bash
pm2 save
```

Verify it's running:

```bash
pm2 status
pm2 logs nextjs-app
```

---

## Step 6: Install and Configure Nginx

Install Nginx:

```bash
sudo apt install nginx -y
```

Create Nginx configuration:

```bash
sudo nano /etc/nginx/sites-available/myapp
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/
```

Remove default config (optional):

```bash
sudo rm /etc/nginx/sites-enabled/default
```

Test and restart Nginx:

```bash
sudo nginx -t
sudo systemctl restart nginx
sudo systemctl enable nginx
```

---

## Step 7: Setup SSL with Let's Encrypt (Recommended)

Install Certbot:

```bash
sudo apt install certbot python3-certbot-nginx -y
```

Obtain SSL certificate:

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Follow the prompts. Certbot will automatically configure Nginx for HTTPS.

Test auto-renewal:

```bash
sudo certbot renew --dry-run
```

---

## Step 8: Configure Firewall

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

---

## Useful PM2 Commands

| Command                  | Description          |
| ------------------------ | -------------------- |
| `pm2 status`             | Check app status     |
| `pm2 logs`               | View logs            |
| `pm2 restart nextjs-app` | Restart app          |
| `pm2 stop nextjs-app`    | Stop app             |
| `pm2 delete nextjs-app`  | Remove from PM2      |
| `pm2 monit`              | Real-time monitoring |

---

## Deployment Updates (CI/CD Alternative)

Create a simple deploy script `deploy.sh`:

```bash
#!/bin/bash
cd /var/www/myapp
git pull origin main
npm install
npm run build
pm2 restart nextjs-app
```

Make it executable:

```bash
chmod +x deploy.sh
```

Run when deploying updates:

```bash
./deploy.sh
```

---

## Troubleshooting

**App not accessible:** Check if PM2 is running (`pm2 status`) and Nginx config (`sudo nginx -t`)

**502 Bad Gateway:** Ensure the app is running on port 3000 and Nginx proxy_pass matches

**Permission issues:** Verify file ownership with `ls -la` and adjust with `chown`

**View Nginx logs:**

```bash
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

Your Next.js app is running successfully! 🎉

### Current Status

| Instance | Status    | Memory   | Notes   |
| -------- | --------- | -------- | ------- |
| ID 0     | ✅ Online | 150.9 MB | Healthy |
| ID 1     | ✅ Online | 167.2 MB | Healthy |

Both cluster instances are running with 0 restarts (↺ = 0), which indicates stability.

### Quick Reference Commands

```bash
# View real-time logs
pm2 logs realestate-app

# Monitor CPU/Memory live
pm2 monit

# Restart after code changes
pm2 restart realestate-app

# View detailed info
pm2 show realestate-app

# Check if PM2 will survive reboot
pm2 save
```

### Optional: Scale Instances

```bash
# Scale to 4 instances
pm2 scale realestate-app 4

# Or use all CPU cores
pm2 scale realestate-app max
```

PM2] Freeze a process list on reboot via:
$ pm2 save

[PM2] Remove init script via:
$ pm2 unstartup systemd
