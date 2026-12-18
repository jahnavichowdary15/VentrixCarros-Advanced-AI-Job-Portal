# Running VentrixCarros with Docker

The backend (Node.js + Express + Prisma) runs in Docker. The React frontend stays on
Vercel: it is a static site and does not need Docker.

Files:

| File | Purpose |
|---|---|
| `backend/Dockerfile` | Builds the API image. On start it runs `prisma migrate deploy`, then `node server.js`. |
| `backend/.dockerignore` | Keeps `.env`, `node_modules`, uploads and one-off scripts out of the image. |
| `backend/.env.example` | Every environment variable the API needs. Copy to `backend/.env`. |
| `docker-compose.yml` | Runs the API and a MySQL 8.4 database together, with volumes for data and photos. |

---

## 1. Run it on your computer

Install Docker Desktop, then from the repository root:

```bash
cp backend/.env.example backend/.env      # Windows PowerShell: copy backend\.env.example backend\.env
# edit backend/.env: JWT_SECRET, RESEND_API_KEY, EMAIL_FROM, GROQ_API_KEY, CRON_SECRET
docker compose up -d --build
```

- API: http://localhost:5000/api/v1/health
- Logs: `docker compose logs -f backend`
- Stop: `docker compose down` (data is kept; `docker compose down -v` deletes it)

`DATABASE_URL` in `backend/.env` is ignored here: compose points the API at its own `db` service.
Set the database passwords with `MYSQL_PASSWORD` and `MYSQL_ROOT_PASSWORD` in a `.env` file at the
repository root (next to `docker-compose.yml`).

---

## 2. Hosting options

### Option A: Render with Docker (free, same limits as today)

1. Render dashboard → your backend service → **Settings**.
2. **Runtime / Language**: Docker. **Root Directory**: `backend`. **Dockerfile Path**: `./Dockerfile`.
3. Keep your existing environment variables (`DATABASE_URL` pointing at your current MySQL host,
   `JWT_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`, `GROQ_API_KEY`, `CRON_SECRET`, `FRONTEND_URL`).
4. Deploy.

Still true on the free plan: the server sleeps when idle, and the disk is wiped on every deploy and
restart, so profile photos are lost. Keep the cron-job.org job for digests.

### Option B: Your own small server with Docker Compose (recommended once you have real users)

A small Linux VPS (DigitalOcean, Hetzner, AWS Lightsail, or Oracle Cloud's Always Free tier) runs
`docker compose` 24/7. This fixes all three free-tier problems: no sleeping, photos persist in a
volume, and the database lives next to the API.

1. Create an Ubuntu server, point a domain such as `api.yourdomain.com` at its IP (DNS A record).
2. Install Docker: `curl -fsSL https://get.docker.com | sh`
3. Clone the repo, create `backend/.env` and a root `.env` with strong `MYSQL_PASSWORD` /
   `MYSQL_ROOT_PASSWORD`.
4. In `docker-compose.yml`, change `"5000:5000"` to `"127.0.0.1:5000:5000"` so the API is only
   reachable through HTTPS.
5. Add HTTPS with Caddy (automatic Let's Encrypt certificates):
   ```bash
   sudo apt install -y caddy
   echo 'api.yourdomain.com {
     reverse_proxy 127.0.0.1:5000
   }' | sudo tee /etc/caddy/Caddyfile
   sudo systemctl reload caddy
   ```
6. `docker compose up -d --build`
7. On Vercel set `VITE_API_ORIGIN=https://api.yourdomain.com` and redeploy the frontend.
8. If your frontend moves to a new domain, add that domain to `allowedOrigins` in
   `backend/server.js`.

To update after a `git push`: `git pull && docker compose up -d --build`.

---

## 3. Managing user data

### Where the data lives

| Data | Where |
|---|---|
| Accounts, profiles, jobs, applications, resumes, cover letters, interviews, roadmaps, salary reports, notifications | MySQL |
| Profile photos | `uploads` Docker volume (`/app/uploads` in the container) |
| Secrets (JWT, Resend, Groq keys) | `backend/.env` on the server only, never in Git |

Passwords are stored as bcrypt hashes and OTP codes as HMAC hashes, never in plain text.

### Backups (Option B)

Daily database backup, keeping 14 days. Add with `crontab -e` on the server:

```cron
0 2 * * * cd /home/ubuntu/ventrix-job-portal && docker compose exec -T db sh -c 'mysqldump -uroot -p"$MYSQL_ROOT_PASSWORD" --single-transaction ventrixcarros' | gzip > /home/ubuntu/backups/db-$(date +\%F).sql.gz && find /home/ubuntu/backups -name 'db-*.sql.gz' -mtime +14 -delete
```

Back up photos (the volume name starts with your project folder name; check with `docker volume ls`):

```bash
docker run --rm -v ventrix-job-portal_uploads:/data -v /home/ubuntu/backups:/backup alpine tar czf /backup/uploads-$(date +%F).tgz -C /data .
```

Copy the `backups` folder off the server regularly (for example to Google Drive or S3). A backup that
only lives on the same server is lost with it.

Restore a database backup:

```bash
gunzip -c backups/db-2026-12-16.sql.gz | docker compose exec -T db sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" ventrixcarros'
```

### Moving your existing users to the new database

```bash
# 1. Export from the current MySQL host
mysqldump -h OLD_HOST -u OLD_USER -p --single-transaction OLD_DATABASE > ventrix-export.sql
# 2. Import into the compose database
docker compose exec -T db sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" ventrixcarros' < ventrix-export.sql
```

Do this before users start signing up on the new server.

### Good practice

- Take a backup before every deploy: the container applies new migrations automatically on start.
- Never expose MySQL's port (3306) to the internet; compose keeps it on the internal network.
- Rotate `JWT_SECRET` only if it leaks: rotating it logs everyone out.
- There is no "delete my account" endpoint yet. Until there is, delete on request with
  `DELETE FROM User WHERE email = '...';` (profiles, resumes and other personal rows cascade).
  Jobs posted by a company account must be deleted first.
