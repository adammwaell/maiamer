# Netlify Deployment Checklist for maiamer.com

## ✅ Files Created
- `_redirects` file created at root (same level as `index.html`)

## 🔧 Netlify Configuration Steps

### 1. Verify Publish Directory
In Netlify dashboard:
- Go to **Site settings** → **Build & deploy** → **Build settings**
- **Publish directory** should be: `.` (root) or leave empty
- This ensures `index.html` and `_redirects` are at the root

### 2. Verify Domain Settings
In Netlify dashboard:
- Go to **Domain settings**
- Verify `maiamer.com` is set as the **Primary domain**
- Verify `www.maiamer.com` is added as an alias
- Both should show SSL/TLS status as **Active**

### 3. DNS Configuration (Already Done ✅)
Your DNS nameservers are correctly set:
- `dns1.p03.nsone.net`
- `dns2.p03.nsone.net`
- `dns3.p03.nsone.net`
- `dns4.p03.nsone.net`

### 4. SSL/TLS Certificate
- Netlify should automatically provision Let's Encrypt certificate
- Check **Domain settings** → **HTTPS** to confirm certificate is active

## 📋 What the _redirects File Does

1. **HTTP → HTTPS**: All HTTP traffic redirects to HTTPS (301 permanent redirect)
2. **www → non-www**: All www.maiamer.com traffic redirects to maiamer.com (canonical domain)
3. **SPA Fallback**: Serves index.html for all routes (for client-side routing)

## 🚀 Next Steps

1. **Commit and push** the `_redirects` file to your repository
2. **Redeploy** on Netlify (or let auto-deploy trigger)
3. **Test** the redirects:
   - Visit `http://maiamer.com` → should redirect to `https://maiamer.com`
   - Visit `http://www.maiamer.com` → should redirect to `https://maiamer.com`
   - Visit `https://www.maiamer.com` → should redirect to `https://maiamer.com`
4. **Check browser**: The lock icon should appear after redirects are active

## 🔍 Troubleshooting

### If "Not Secure" still shows:
1. **Wait 5-10 minutes** after deployment for DNS/SSL propagation
2. **Clear browser cache** and hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
3. **Check in incognito/private mode** to rule out cache issues
4. **Verify SSL certificate** in Netlify dashboard is active
5. **Check browser console** for any mixed content warnings

### If redirects don't work:
1. Verify `_redirects` file is in the **publish directory root**
2. Check Netlify build logs to ensure `_redirects` is being processed
3. Verify file has no syntax errors (should be plain text, no BOM)

## ✅ Verification Commands

After deployment, test with:
```bash
# Test HTTP to HTTPS redirect
curl -I http://maiamer.com

# Test www to non-www redirect
curl -I https://www.maiamer.com

# Should see: HTTP/1.1 301 Moved Permanently
# And: Location: https://maiamer.com/...
```



