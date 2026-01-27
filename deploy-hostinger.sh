#!/bin/bash

echo "🚀 Building site for Hostinger deployment..."
echo ""

# Build the project
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build completed successfully!"
    echo ""
    echo "📦 Files ready in the 'dist' folder"
    echo ""
    echo "📋 Next steps for Hostinger deployment:"
    echo ""
    echo "1. Login to Hostinger Panel: https://hpanel.hostinger.com"
    echo "2. Open File Manager → public_html"
    echo "3. Delete any existing files in public_html"
    echo "4. Upload ALL files from the 'dist' folder to public_html"
    echo "5. IMPORTANT: Make sure .htaccess file is uploaded (enable 'Show hidden files')"
    echo "6. Set .htaccess permissions to 644"
    echo "7. Test your site: https://treetrimmingteamdubai.com"
    echo ""
    echo "📖 For detailed instructions, see: HOSTINGER-DEPLOYMENT.md"
    echo ""
    echo "Files to upload:"
    ls -la dist/
else
    echo ""
    echo "❌ Build failed! Please fix errors and try again."
    exit 1
fi
