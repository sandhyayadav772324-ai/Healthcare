# Deployment Guide

## Deployment Platforms

Choose one of the platforms below based on your needs:

---

## Option 1: Vercel (Recommended for Vite)

Vercel is optimized for modern frontend frameworks and has excellent Vite support.

### Prerequisites
- GitHub account (or GitLab/Bitbucket)
- Repository pushed to Git

### Step 1: Push to Git

```bash
git init
git add .
git commit -m "Initial commit: AI Health Companion"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-health-companion.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Select your repository
4. Framework: Select "Vite"
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click "Deploy"

### Step 3: Environment Variables

1. Go to Settings → Environment Variables
2. Add:
   ```
   VITE_API_BASE_URL = https://your-api.example.com/api
   VITE_API_TIMEOUT = 10000
   ```
3. Redeploy to apply changes

### Result
Your app will be live at: `https://your-project-name.vercel.app`

---

## Option 2: Netlify

### Prerequisites
- GitHub account
- Repository pushed to Git

### Step 1: Connect Repository

1. Go to https://netlify.com
2. Click "New site from Git"
3. Choose your Git provider
4. Select your repository

### Step 2: Configure Build Settings

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Click "Deploy"

### Step 3: Set Environment Variables

1. Site settings → Build & deploy → Environment
2. Add environment variables:
   ```
   VITE_API_BASE_URL = https://your-api.example.com/api
   ```
3. Trigger redeploy

### Result
Your app will be live at: `https://your-site-name.netlify.app`

---

## Option 3: GitHub Pages (Free)

### Limitations
- Only works if repo is public
- Cannot use custom domain easily
- No server-side rendering

### Setup

1. Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/ai-health-companion/',
  // ... rest of config
})
```

2. Add deployment script to `package.json`:
```json
{
  "scripts": {
    "build": "tsc && vite build",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

4. Deploy:
```bash
npm run deploy
```

### Result
Your app will be live at: `https://YOUR_USERNAME.github.io/ai-health-companion/`

---

## Option 4: Self-Hosted (Own Server)

### Prerequisites
- Server with Node.js installed
- Domain name (optional)
- SSH access to server

### Step 1: Build Project

```bash
npm run build
```

This creates a `dist` folder with optimized production files.

### Step 2: Upload to Server

Using SCP:
```bash
scp -r dist/* user@your-server.com:/var/www/healthcare-app
```

Or use SFTP client like FileZilla.

### Step 3: Configure Web Server

#### Using Nginx

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        root /var/www/healthcare-app;
        try_files $uri $uri/ /index.html;
        expires -1;
        add_header Cache-Control "public, max-age=0";
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Restart nginx:
```bash
sudo systemctl restart nginx
```

#### Using Apache

Create `.htaccess` in `dist` folder:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Cache static assets
<FilesMatch "\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$">
  Header set Cache-Control "max-age=31536000, public"
</FilesMatch>

# Don't cache HTML
<FilesMatch "\.html$">
  Header set Cache-Control "max-age=0, public, must-revalidate"
</FilesMatch>
```

### Step 4: Setup SSL/HTTPS

Using Let's Encrypt (free):
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d your-domain.com
```

Update Nginx config:
```nginx
server {
    listen 443 ssl http2;
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    # ... rest of config
}

server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

---

## Pre-Deployment Checklist

### Code Quality
- [ ] All console errors resolved
- [ ] No TypeScript compilation errors
- [ ] All pages tested in development
- [ ] Forms submit correctly
- [ ] Navigation works properly
- [ ] Charts render with data

### Performance
- [ ] Run `npm run build` - check bundle size
- [ ] Lighthouse audit: 90+ score
- [ ] Images optimized
- [ ] CSS/JS minified
- [ ] No unused dependencies

### Security
- [ ] Remove console.log statements in production
- [ ] Check for hardcoded API keys
- [ ] Ensure HTTPS is enabled
- [ ] CORS properly configured
- [ ] Environment variables set correctly

### Functionality
- [ ] API endpoints configured
- [ ] Authentication working
- [ ] Data persists correctly
- [ ] Responsive design verified
- [ ] Mobile testing done
- [ ] Dark mode working

### Configuration
- [ ] `.env.local` file created with API URL
- [ ] API_BASE_URL points to production
- [ ] Database connected (if backend)
- [ ] Email service configured (if needed)
- [ ] Analytics setup (optional)

---

## Production Build

### Create Optimized Build

```bash
npm run build
```

This creates a `dist` folder with:
- Minified JavaScript
- Optimized CSS
- Compressed images
- Removed source maps
- Tree-shaken dependencies

### Preview Production Build Locally

```bash
npm run preview
```

Opens at `http://localhost:5173` - this is exactly what production will look like.

### Check Bundle Size

```bash
npm run build
```

Check the terminal output for bundle size information.

If bundles are large:
1. Check for unused dependencies: `npm ls` 
2. Use dynamic imports for large components:
   ```typescript
   const LazyComponent = React.lazy(() => import('./Component'));
   ```
3. Consider code splitting: Check Vite docs

---

## Environment Variables for Production

Create `.env.production`:

```env
VITE_API_BASE_URL=https://api.your-domain.com/api
VITE_API_TIMEOUT=10000
VITE_APP_NAME=AI Health Companion
VITE_ANALYTICS_KEY=your-analytics-key
```

### Per Platform:

#### Vercel
Settings → Environment Variables → Production

#### Netlify
Site Settings → Build & Deploy → Environment

#### Self-Hosted
Create `.env` file on server with production values

---

## CI/CD Deployment (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

### Setup Secrets

1. Go to Repository → Settings → Secrets and variables → Actions
2. Add:
   - `VERCEL_TOKEN`: From Vercel account settings
   - `VERCEL_ORG_ID`: From Vercel organization
   - `VERCEL_PROJECT_ID`: From Vercel project

---

## Post-Deployment

### Monitor Performance

1. **Vercel Analytics**: Dashboard → Analytics
2. **Netlify Analytics**: Site settings → Analytics
3. **Google Analytics**: Add tracking code

### Monitor Errors

Add error tracking:
```typescript
// src/lib/error-tracking.ts
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://your-sentry-dsn@sentry.io/12345",
  environment: import.meta.env.MODE,
});
```

### Collect User Feedback

- Add Sentry Session Replay
- Implement user feedback widget
- Monitor API performance
- Track user interactions

### Update Content

1. Modify content in pages
2. Commit and push to git
3. Deployment happens automatically (most platforms)
4. Check deployment status

### Hotfix Deployment

If urgent fix needed:
```bash
# Fix bug locally
# Test thoroughly
git add .
git commit -m "Fix: [issue description]"
git push

# Monitor deployment (automatically triggered on main branch push)
```

---

## SSL/HTTPS Setup

### Vercel
- Automatic with free SSL certificate
- Auto-renews
- Configure custom domain in settings

### Netlify
- Automatic with free Let's Encrypt
- Auto-renews
- Configure custom domain in settings

### Self-Hosted
```bash
# Install Certbot
sudo apt install certbot

# Get certificate
sudo certbot certonly --standalone -d your-domain.com

# Auto-renewal
sudo certbot renew --dry-run
sudo systemctl enable certbot.timer
```

---

## Rollback Strategy

### Vercel/Netlify
- Dashboard shows deployment history
- Click previous deployment to rollback
- Or push a new commit to re-deploy

### GitHub Pages
```bash
git revert COMMIT_HASH
git push
```

### Self-Hosted
```bash
# Keep previous build
mv dist dist-v1
# Restore previous version
cp dist-backup dist
```

---

## Monitoring & Maintenance

### Uptime Monitoring
- Uptime Robot (free)
- StatusCake
- Pingdom

### Log Monitoring
```bash
# Netlify logs
netlify logs:tail

# Vercel logs
vercel logs

# Self-hosted (nginx)
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### Update Dependencies
```bash
# Check for outdated packages
npm outdated

# Update to latest versions
npm update

# Or update specific package
npm install package-name@latest
```

---

## Scaling & Performance Optimization

### For High Traffic

1. **Add CDN**: Cloudflare, Fastly
2. **Enable caching headers**: Already configured
3. **Compression**: Enable gzip/brotli
4. **Database optimization**: If using backend

### Lighthouse Score Improvement

Run audit:
```bash
npm run build
npm run preview
# Open DevTools → Lighthouse
```

Optimize:
- Lazy load images
- Code split large bundles
- Optimize fonts (use system fonts)
- Remove unused CSS
- Minimize JavaScript

---

## Common Deployment Issues

### Issue: "Build fails with missing dependencies"
**Solution**: Ensure all dependencies are in `package.json`
```bash
npm install --save missing-package
git push
```

### Issue: "Blank page in production"
**Solution**: Check browser console for errors
1. Open DevTools (F12) → Console
2. Check for JavaScript errors
3. Verify API endpoints in `.env.production`
4. Check base path in `vite.config.ts`

### Issue: "CSS/JS not loading"
**Solution**: Clear CDN cache
- Vercel: Auto cache-busting
- Netlify: Deploy → Clear cache and redeploy
- CloudFlare: Caching → Purge cache

### Issue: "API requests failing in production"
**Solution**: Check CORS and API URL
```bash
# Test API endpoint
curl https://api.your-domain.com/api/health

# Check CORS headers
# Should include: Access-Control-Allow-Origin: *
```

---

## Backup & Recovery

### Backup Strategy
```bash
# Regular backups
rsync -avz dist/ backup/dist-$(date +%Y%m%d)

# Or use Git
git tag production-v1
git push origin production-v1
```

### Recovery
```bash
# Restore from git tag
git checkout production-v1
npm run build
# Deploy restored version
```

---

## Final Checklist Before Going Live

- [ ] Domain registered
- [ ] SSL certificate configured
- [ ] API endpoints configured
- [ ] Environment variables set
- [ ] Database migrated (if applicable)
- [ ] Email service configured (if needed)
- [ ] Monitoring setup
- [ ] Error tracking enabled
- [ ] Analytics configured
- [ ] Performance optimized
- [ ] Security audit passed
- [ ] Mobile tested
- [ ] Dark mode tested
- [ ] Accessibility tested
- [ ] Load tested (optional)
- [ ] Backup strategy in place
- [ ] Deployment process documented
- [ ] Team trained on deployment

---

## Support & Resources

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Pages: https://pages.github.com
- Let's Encrypt: https://letsencrypt.org
- Nginx Docs: https://nginx.org/en/docs
- React Deployment: https://react.dev/learn/deployment

**Congratulations! Your AI Health Companion is now live! 🚀**
