# How to Deploy Your Portfolio Website to GitHub

This guide will walk you through the complete process of uploading your fullstack portfolio website to GitHub and making it live on the internet.

## Prerequisites

Before you begin, make sure you have:
- A GitHub account (create one at [github.com](https://github.com) if you don't have one)
- Git installed on your computer
- All your portfolio files downloaded from the previous step

## Method 1: GitHub Pages (Recommended for Frontend)

### Step 1: Create a New Repository

1. **Go to GitHub.com** and sign in to your account
2. **Click the "+" button** in the top-right corner and select "New repository"
3. **Name your repository** either:
   - `your-username.github.io` (for main portfolio site)
   - `portfolio` or any other name (for project-specific site)
4. **Make it Public** so GitHub Pages can host it for free
5. **Don't initialize** with README, .gitignore, or license (since you have existing files)
6. **Click "Create repository"**

### Step 2: Prepare Your Files

1. **Download all files** from your portfolio project:
   - `index.html`
   - `style.css`
   - `app.js`
   - Any image files
   - `server.js` (if using full backend)
   - `package.json` (if using full backend)

2. **Create a new folder** on your computer (e.g., "my-portfolio")
3. **Copy all downloaded files** into this folder

### Step 3: Initialize Git Repository

Open terminal/command prompt in your project folder and run:

```bash
# Initialize Git repository
git init

# Add all files to Git
git add .

# Create your first commit
git commit -m "Initial portfolio commit"

# Add your GitHub repository as remote origin
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY-NAME.git

# Push to GitHub
git push -u origin main
```

**Replace `YOUR-USERNAME` and `YOUR-REPOSITORY-NAME` with your actual GitHub username and repository name.**

### Step 4: Enable GitHub Pages

1. **Go to your repository** on GitHub.com
2. **Click "Settings"** tab
3. **Scroll down to "Pages"** in the left sidebar
4. **Under "Source"**, select "Deploy from a branch"
5. **Select "main" branch** and "/ (root)" folder
6. **Click "Save"**

### Step 5: Access Your Live Website

After a few minutes, your website will be live at:
- If repository name is `your-username.github.io`: `https://your-username.github.io`
- If repository name is something else: `https://your-username.github.io/repository-name`

## Method 2: Full-Stack Deployment (For Backend Features)

Since your portfolio includes a contact form backend, you'll need a platform that supports Node.js:

### Option A: Vercel (Recommended)

1. **Go to [vercel.com](https://vercel.com)** and sign up with GitHub
2. **Click "New Project"**
3. **Import your GitHub repository**
4. **Configure environment variables**:
   - `EMAIL_USER`: your-email@gmail.com
   - `EMAIL_PASS`: your-app-password
   - `WEB3FORMS_ACCESS_KEY`: your-web3forms-key
5. **Deploy**

### Option B: Netlify

1. **Go to [netlify.com](https://netlify.com)** and sign up
2. **Drag and drop your project folder** or connect GitHub
3. **For backend features**, use Netlify Functions or integrate with Web3Forms

### Option C: Heroku

1. **Install Heroku CLI**
2. **Create new Heroku app**:
```bash
heroku create your-portfolio-name
```
3. **Set environment variables**:
```bash
heroku config:set EMAIL_USER=your-email@gmail.com
heroku config:set EMAIL_PASS=your-app-password
```
4. **Deploy**:
```bash
git push heroku main
```

## Setting Up Email Functionality

### For Gmail SMTP (Backend Method):

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security → App passwords
   - Generate password for "Mail"
3. **Use this 16-character password** in your environment variables

### For Web3Forms (Simpler Method):

1. **Sign up at [web3forms.com](https://web3forms.com)**
2. **Get your access key**
3. **Update your contact form** to use Web3Forms API
4. **No server required** - works with static hosting

## File Structure for GitHub

Your repository should look like this:

```
your-portfolio/
├── index.html          # Main website file
├── style.css           # Styles and animations
├── app.js              # Frontend JavaScript
├── server.js           # Backend server (if using full-stack)
├── package.json        # Dependencies (if using full-stack)
├── .env.example        # Environment variables template
├── README.md           # Project documentation
└── assets/             # Images and other files
    └── your-photo.jpg
```

## Updating Your Website

After making changes to your code:

```bash
# Add changes
git add .

# Commit changes
git commit -m "Update portfolio with new features"

# Push to GitHub
git push origin main
```

Your live website will automatically update within a few minutes.

## Troubleshooting

### Common Issues:

1. **404 Error**: Make sure your main file is named `index.html`
2. **CSS/JS not loading**: Check file paths are correct (use relative paths)
3. **Contact form not working**: 
   - For GitHub Pages: Use Web3Forms
   - For full-stack: Deploy to Vercel/Heroku with proper environment variables
4. **Images not showing**: Make sure image files are uploaded and paths are correct

### GitHub Pages Limitations:

- Only supports static websites (HTML, CSS, JavaScript)
- No server-side code (PHP, Node.js, Python)
- For backend features, use services like Web3Forms or deploy to other platforms

## Custom Domain (Optional)

To use your own domain name:

1. **Buy a domain** from any registrar
2. **In your repository**, create a file named `CNAME`
3. **Add your domain** to the CNAME file: `www.yourdomain.com`
4. **Configure DNS** at your domain registrar to point to GitHub Pages

## Security Notes

- Never commit sensitive information like passwords or API keys
- Use environment variables for sensitive data
- Keep your `.env` file in `.gitignore`
- Use the provided `.env.example` as a template

## Next Steps

1. **Test your live website** thoroughly
2. **Share the URL** with potential employers or clients
3. **Keep updating** your portfolio with new projects
4. **Monitor** your contact form to ensure it's working
5. **Consider analytics** tools like Google Analytics to track visitors

Your portfolio is now live and professional! 🚀

## Need Help?

If you encounter any issues:
1. Check the GitHub repository's "Issues" tab for solutions
2. Review GitHub Pages documentation
3. Test locally first before pushing to GitHub
4. Make sure all file paths are correct and files are properly committed