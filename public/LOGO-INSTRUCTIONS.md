# Logo Setup Instructions

## Required Files

Please add your RC logo image files to this `/public` folder:

### 1. Main Logo (for website)
- **File name:** `rc-logo.png`
- **Recommended size:** 512x512px or larger
- **Format:** PNG with transparent background preferred
- **Usage:** This will appear in the navbar and throughout the site

### 2. Favicon Files (for browser tab icon)

Generate multiple sizes of your RC logo for different devices:

- **favicon.ico** - 48x48px (classic favicon)
- **favicon-16x16.png** - 16x16px
- **favicon-32x32.png** - 32x32px
- **apple-touch-icon.png** - 180x180px (for iOS home screen)

## How to Generate Favicons

### Option 1: Online Tool (Easiest)
1. Visit https://favicon.io/favicon-converter/
2. Upload your RC logo image
3. Download the generated favicon package
4. Copy all files to the `/public` folder

### Option 2: Manual Creation
1. Save your RC logo as different sizes using an image editor
2. For `.ico` format, use an online converter or Photoshop/GIMP
3. Place all files in the `/public` folder

## Current Setup

The website is already configured to use these files:
- Logo component updated to use `/rc-logo.png`
- HTML head includes references to all favicon formats
- Page title updated to "Ravi Chandra CA Academy"

Once you add the image files, they will automatically appear on the website!
