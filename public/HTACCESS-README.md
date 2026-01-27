# .htaccess Configuration Guide

## What is .htaccess?

The `.htaccess` file is a configuration file for Apache web servers (used by Hostinger). It controls:
- URL redirects (www to non-www)
- HTTPS forcing
- Security headers
- Caching rules
- Compression

## Current Configuration

### 1. HTTPS Redirect
Forces all HTTP traffic to HTTPS for security.

```apache
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

**Result**: http://treetrimmingteamdubai.com → https://treetrimmingteamdubai.com

### 2. WWW to Non-WWW Redirect
Redirects www subdomain to root domain (prevents duplicate content).

```apache
RewriteCond %{HTTP_HOST} ^www\.treetrimmingteamdubai\.com$ [NC]
RewriteRule ^(.*)$ https://treetrimmingteamdubai.com/$1 [L,R=301]
```

**Result**: https://www.treetrimmingteamdubai.com → https://treetrimmingteamdubai.com

### 3. Security Headers
Protects against common web attacks.

- **X-Content-Type-Options**: Prevents MIME type sniffing
- **X-Frame-Options**: Prevents clickjacking attacks
- **X-XSS-Protection**: Enables browser XSS protection
- **Referrer-Policy**: Controls referrer information

### 4. Compression (Gzip)
Compresses text files before sending to browser (faster loading).

Compresses:
- HTML, CSS, JavaScript
- JSON, XML
- Plain text

**Result**: Reduces file sizes by 70-90%

### 5. Browser Caching
Tells browsers to cache static files (images, CSS, JS).

- **Images**: Cached for 1 year
- **CSS/JS**: Cached for 1 month
- **HTML**: Not cached (always fresh)

**Result**: Faster page loads for returning visitors

### 6. Security Features
- **Prevents directory browsing**: Users can't see file listings
- **Protects hidden files**: Files starting with `.` are protected

## Installation on Hostinger

### Method 1: Automatic (Recommended)
When you run `npm run build`, the `.htaccess` file is automatically copied to the `dist` folder.

### Method 2: Manual Upload
1. Go to Hostinger File Manager
2. Navigate to `public_html`
3. Click "Upload" and select `.htaccess`
4. Enable "Show hidden files" to see it
5. Set permissions to **644**

### Method 3: Create Directly in Hostinger
1. Hostinger File Manager → public_html
2. Click "New File"
3. Name it `.htaccess` (with the dot at the beginning)
4. Paste the contents from `/public/.htaccess`
5. Save and set permissions to 644

## Troubleshooting

### 500 Internal Server Error

**Cause**: Apache modules not enabled or syntax error

**Solution 1**: Contact Hostinger support to enable:
- mod_rewrite
- mod_headers
- mod_deflate
- mod_expires

**Solution 2**: Use minimal .htaccess:
```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\.treetrimmingteamdubai\.com$ [NC]
RewriteRule ^(.*)$ https://treetrimmingteamdubai.com/$1 [L,R=301]
```

### WWW Redirect Not Working

**Causes**:
1. DNS not configured properly
2. .htaccess not uploaded
3. Browser cache

**Solutions**:
1. Check DNS has both @ and www records
2. Verify .htaccess exists in public_html root
3. Test in incognito mode
4. Wait 24-48 hours for DNS propagation
5. Use redirect checker: https://www.redirect-checker.org/

### Redirects Creating a Loop

**Cause**: Multiple redirects conflicting

**Solution**: Make sure you don't have:
- Conflicting rules in .htaccess
- Hostinger panel redirects enabled
- Cloudflare page rules conflicting

Check redirect order:
1. First: HTTP to HTTPS
2. Second: WWW to non-WWW

### Cache Not Working

**Cause**: Hosting provider has own caching

**Solution**:
1. Enable Hostinger cache: Panel → Cache Manager
2. Combine with .htaccess rules
3. May need to clear Hostinger cache after changes

### Compression Not Working

**Cause**: mod_deflate not enabled

**Solution**:
1. Contact Hostinger support
2. OR remove compression section from .htaccess
3. Use Cloudflare for compression instead

## Testing Your .htaccess

### Test 1: WWW Redirect
```bash
curl -I https://www.treetrimmingteamdubai.com
```
Expected: `Location: https://treetrimmingteamdubai.com/`

### Test 2: HTTPS Redirect
```bash
curl -I http://treetrimmingteamdubai.com
```
Expected: `Location: https://treetrimmingteamdubai.com`

### Test 3: Security Headers
```bash
curl -I https://treetrimmingteamdubai.com
```
Expected headers:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block

### Test 4: Compression
```bash
curl -H "Accept-Encoding: gzip" -I https://treetrimmingteamdubai.com
```
Expected: `Content-Encoding: gzip`

### Online Testing Tools
- **Redirect Checker**: https://www.redirect-checker.org/
- **Security Headers**: https://securityheaders.com/
- **HTTP Compression**: https://www.giftofspeed.com/gzip-test/

## File Permissions

Correct permissions for .htaccess:
```
chmod 644 .htaccess
```

Breakdown:
- **Owner**: Read + Write (6)
- **Group**: Read only (4)
- **Public**: Read only (4)

## Important Notes

1. **Case Sensitive**: `.htaccess` must be lowercase with dot
2. **No Extension**: It's `.htaccess`, not `.htaccess.txt`
3. **Hidden File**: Enable "Show hidden files" in File Manager
4. **Location**: Must be in `public_html` root directory
5. **Backup**: Always keep a backup before modifying

## Alternative: If .htaccess Doesn't Work

If Hostinger doesn't support .htaccess or you get errors, use their control panel:

1. **Hostinger Panel → Redirects**
2. Add 301 redirect:
   - From: www.treetrimmingteamdubai.com/*
   - To: https://treetrimmingteamdubai.com/$1

3. **Force HTTPS**: Enable in SSL settings

## Need Help?

- **Hostinger Support**: 24/7 live chat in control panel
- **Documentation**: https://support.hostinger.com
- **Community**: Hostinger forums

---

**Last Updated**: January 27, 2026
