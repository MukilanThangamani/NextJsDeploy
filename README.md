# nextjs-ec2-deploy

A production-ready Next.js app template covering:

- 🐳 **Docker** — multi-stage builds for lean images
- ⚙️ **GitHub Actions** — CI/CD pipeline (build → push → deploy)
- ☁️ **AWS EC2** — deployment target
- 🔁 **Nginx** — reverse proxy with SSL, caching & rate limiting

---

## Project Structure

```
nextjs-ec2-deploy/
├── src/app/                  # Next.js App Router pages
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── nginx/
│   ├── nginx.conf            # Nginx reverse proxy config
│   └── certs/                # SSL certs go here (gitignored)
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions CI/CD pipeline
├── Dockerfile                # Multi-stage production build
├── docker-compose.yml        # Local dev (app only)
├── docker-compose.stage.yml  # Staging/EC2 (app + nginx)
├── .env.example              # Template for environment variables
└── next.config.js
```

---

## 1. Docker — Local Development

```bash
# Copy env file
cp .env.example .env

# Build and run (app only, port 3000)
docker compose up --build

# Open http://localhost:3000
```

---

## 2. Docker — Staging Stack (App + Nginx)

```bash
# Runs Next.js + Nginx together
docker compose -f docker-compose.stage.yml up -d --build

# App served via Nginx on port 80/443
```

> **SSL**: Place `fullchain.pem` and `privkey.pem` from Let's Encrypt in `nginx/certs/`
> 
> Get certs with: `certbot certonly --standalone -d yourdomain.com`

---

## 3. EC2 Setup (one-time)

### Launch EC2 instance
1. Ubuntu 22.04 LTS, t3.small or larger
2. Security group inbound rules:
   - Port 22 (SSH) — your IP only
   - Port 80 (HTTP) — 0.0.0.0/0
   - Port 443 (HTTPS) — 0.0.0.0/0

### Install Docker on EC2
```bash
ssh ubuntu@<EC2_PUBLIC_IP>

# Install Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker ubuntu
newgrp docker

# Install Docker Compose plugin
sudo apt-get install -y docker-compose-plugin

# Create app directory
mkdir ~/app
```

---

## 4. GitHub Actions — CI/CD Setup

### Add these secrets to your GitHub repo
> Settings → Secrets and variables → Actions → New repository secret

| Secret | Value |
|--------|-------|
| `EC2_HOST` | Your EC2 public IP or domain |
| `EC2_USER` | `ubuntu` (or `ec2-user` for Amazon Linux) |
| `EC2_SSH_PRIVATE_KEY` | Contents of your EC2 `.pem` key file |
| `ENV_FILE` | Full contents of your `.env` file |

### Pipeline flow (on push to `main`)
```
Push to main
    │
    ▼
Build Docker image
    │
    ▼
Push to ghcr.io (GitHub Container Registry)
    │
    ▼
SSH into EC2
    │
    ├── Write .env
    ├── docker pull latest image
    ├── docker compose up -d
    └── docker image prune
```

The `GITHUB_TOKEN` secret is automatically provided by GitHub — no setup needed for ghcr.io auth.

---

## 5. Nginx Configuration

The `nginx/nginx.conf` includes:

- **HTTP → HTTPS redirect** (301)
- **SSL/TLS** with TLS 1.2/1.3 only
- **Security headers** (HSTS, X-Frame-Options, CSP-ready)
- **Gzip compression**
- **Long-lived cache** for `/_next/static/` assets
- **Rate limiting** on `/api/` routes (30 req/s)
- **WebSocket support** for Next.js HMR / live features
- **Proxy headers** (`X-Forwarded-For`, `X-Real-IP`, etc.)

Update `server_name _` to your actual domain in `nginx.conf`.

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | `production` / `development` |
| `NEXT_PUBLIC_API_URL` | Public API base URL (optional) |

Add more in `.env` (copy from `.env.example`).

---

## Quick Commands

```bash
# Local dev (Next.js only, hot reload)
npm run dev

# Local Docker build test
docker build -t myapp .
docker run -p 3000:3000 myapp

# Check running containers on EC2
ssh ubuntu@<EC2_IP> "docker ps"

# View app logs on EC2
ssh ubuntu@<EC2_IP> "docker logs nextjs_app -f"

# View Nginx logs on EC2
ssh ubuntu@<EC2_IP> "docker logs nginx_proxy -f"

# Restart stack manually on EC2
ssh ubuntu@<EC2_IP> "cd ~/app && docker compose -f docker-compose.stage.yml restart"
```
