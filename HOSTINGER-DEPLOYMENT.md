# Hostinger Deployment Guide

## 📦 How to Deploy Your Site on Hostinger

### Method 1: File Manager (Easiest)

1. **Build Your Project**
   ```bash
   npm run build
   ```
   This creates a `dist` folder with all your files.

2. **Login to Hostinger**
   - Go to https://hpanel.hostinger.com
   - Click on your hosting account

3. **Open File Manager**
   - Navigate to `public_html` folder
   - Delete default files (index.html, etc.)

4. **Upload Files**
   - Upload ALL contents from your `dist` folder to `public_html`
   - Make sure `.htaccess` file is uploaded (it's hidden, enable "Show hidden files")
   - Upload structure should be:
     ```
     public_html/
     ├── .htaccess (IMPORTANT!)
     ├── index.html
     ├── assets/
     ├── logo.jpeg
     ├── hero-bg.png
     ├── robots.txt
     ├── sitemap.xml
     └── ... other files
     ```

### Method 2: FTP/SFTP (Recommended for Faster Uploads)

1. **Get FTP Credentials from Hostinger**
   - Hostinger Panel → FTP Accounts
   - Note: hostname, username, password, port

2. **Use FTP Client**
   - Download FileZilla (free): https://filezilla-project.org/
   - Connect using your FTP credentials
   - Upload `dist` folder contents to `public_html`

3. **Verify .htaccess**
   - Make sure `.htaccess` is in `public_html` root
   - Set permissions to 644

### Method 3: Git Deployment (Advanced)

1. **Hostinger Panel → Advanced → Git**
2. Connect your GitHub repository
3. Set branch to `main`
4. Set deployment path to `public_html`

## 🔧 Post-Deployment Configuration

### 1. Enable SSL Certificate (HTTPS)
- Hostinger Panel → SSL
- Enable "Force HTTPS" (if available)
- Wait 10-15 minutes for SSL activation
- The `.htaccess` file will automatically redirect HTTP to HTTPS

### 2. Configure DNS for WWW Redirect
- Hostinger Panel → DNS/Name Servers
- Ensure you have these records:

| Type  | Name | Points To            | TTL  |
|-------|------|----------------------|------|
| A     | @    | Your server IP       | 3600 |
| A     | www  | Your server IP       | 3600 |

OR use CNAME:
| Type  | Name | Points To                    | TTL  |
|-------|------|------------------------------|------|
| CNAME | www  | treetrimmingteamdubai.com    | 3600 |

The `.htaccess` file will handle redirecting www to non-www.

### 3. Test WWW Redirect
After DNS propagation (can take up to 24 hours):
- Visit: https://www.treetrimmingteamdubai.com
- Should automatically redirect to: https://treetrimmingteamdubai.com
- Check in browser that URL changes

### 4. Verify .htaccess is Working

**Test 1: WWW Redirect**
```bash
curl -I https://www.treetrimmingteamdubai.com
```
Should show: `Location: https://treetrimmingteamdubai.com/`

**Test 2: HTTPS Redirect**
```bash
curl -I http://treetrimmingteamdubai.com
```
Should show: `Location: https://treetrimmingteamdubai.com`

**Test 3: Security Headers**
```bash
curl -I https://treetrimmingteamdubai.com
```
Should include:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`

## 🐛 Troubleshooting

### .htaccess Not Working?

**Problem**: 500 Internal Server Error after uploading .htaccess

**Solutions**:
1. Check file permissions: Set to 644
2. Contact Hostinger support to enable mod_rewrite
3. Simplify .htaccess (remove sections one by one to find issue)

**Minimal .htaccess** (if full version causes errors):
```apache
RewriteEngine On

# Redirect www to non-www
RewriteCond %{HTTP_HOST} ^www\.treetrimmingteamdubai\.com$ [NC]
RewriteRule ^(.*)$ https://treetrimmingteamdubai.com/$1 [L,R=301]

# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

### WWW Still Not Redirecting?

1. **Clear browser cache**: Ctrl+Shift+Delete (Chrome/Firefox)
2. **Test in incognito mode**
3. **Check DNS propagation**: https://dnschecker.org
4. **Wait 24-48 hours** for DNS to fully propagate
5. **Contact Hostinger support** to verify DNS settings

### Site Not Loading?

1. Check if index.html is in public_html root
2. Clear Hostinger cache: Hostinger Panel → Cache Manager
3. Check file permissions: 644 for files, 755 for folders
4. Check error logs: Hostinger Panel → Error Logs

### Images Not Loading?

1. Check case sensitivity: `hero-bg.png` vs `Hero-Bg.png`
2. Check file paths in code
3. Clear browser cache
4. Check file uploaded correctly

## ✅ Post-Deployment Checklist

- [ ] Site loads at https://treetrimmingteamdubai.com
- [ ] www redirects to non-www
- [ ] HTTP redirects to HTTPS
- [ ] All images load correctly
- [ ] Mobile view works properly
- [ ] Contact buttons work (phone, WhatsApp)
- [ ] Forms submit correctly (if any)
- [ ] robots.txt accessible: https://treetrimmingteamdubai.com/robots.txt
- [ ] sitemap.xml accessible: https://treetrimmingteamdubai.com/sitemap.xml
- [ ] No console errors (F12 → Console in browser)

## 🚀 Submit to Search Engines

After deployment:

1. **Google Search Console**
   - https://search.google.com/search-console
   - Add property: treetrimmingteamdubai.com
   - Verify ownership (HTML file or DNS method)
   - Submit sitemap: https://treetrimmingteamdubai.com/sitemap.xml

2. **Google Analytics**
   - https://analytics.google.com
   - Create property for your site
   - Add tracking code to index.html (if needed)

3. **Google My Business**
   - https://business.google.com
   - Create business listing
   - Add location, hours, photos
   - Get reviews!

4. **Bing Webmaster Tools**
   - https://www.bing.com/webmasters
   - Submit your site
   - Import data from Google Search Console (faster)

## 📊 Performance Testing

After deployment, test your site:

1. **Google PageSpeed Insights**
   - https://pagespeed.web.dev/
   - Enter: treetrimmingteamdubai.com
   - Target: 90+ score

2. **GTmetrix**
   - https://gtmetrix.com/
   - Test from multiple locations

3. **Mobile-Friendly Test**
   - https://search.google.com/test/mobile-friendly

4. **SSL Test**
   - https://www.ssllabs.com/ssltest/
   - Should get A rating

## 📞 Hostinger Support

If you encounter issues:
- **Live Chat**: Available 24/7 in Hostinger Panel
- **Tutorials**: https://support.hostinger.com
- **Email Support**: submit@hostinger.com

## 💡 Pro Tips

1. **Enable Cloudflare** (Free CDN)
   - Hostinger Panel → Cloudflare
   - Speeds up site globally
   - Adds extra security

2. **Set Up Automatic Backups**
   - Hostinger Panel → Backups
   - Weekly backups recommended

3. **Monitor Uptime**
   - Use UptimeRobot (free): https://uptimerobot.com
   - Get alerts if site goes down

4. **Regular Updates**
   - Update site content monthly
   - Add blog posts for SEO
   - Update portfolio with new projects

---

**Need Help?** Check Hostinger documentation or contact their 24/7 support.

**Last Updated**: January 27, 2026
