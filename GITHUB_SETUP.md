# GitHub Setup Instructions

## Step 1: Create a GitHub Repository

1. Go to https://github.com and sign in
2. Click the "+" icon in the top right corner → "New repository"
3. Repository name: `do-these` (or any name you prefer)
4. Choose Public or Private
5. **DO NOT** check "Initialize this repository with a README"
6. Click "Create repository"

## Step 2: Initialize Git in Your Project

Open your terminal in the project directory and run:

```bash
cd /Users/16mhn/ReactJS/Lesson1/do-these
git init
```

## Step 3: Add All Files

```bash
git add .
```

## Step 4: Make Your First Commit

```bash
git commit -m "Initial commit: Do these task manager app"
```

## Step 5: Link to Your GitHub Repository

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/do-these.git
```

Or if you prefer SSH (if you have SSH keys set up):

```bash
git remote add origin git@github.com:YOUR_USERNAME/do-these.git
```

## Step 6: Push Your Code

```bash
git branch -M main
git push -u origin main
```

You'll be prompted for your GitHub username and password (or personal access token).

## Step 7: Verify

Go to your GitHub repository page and you should see all your files!

---

## Optional: Deploy to GitHub Pages

If you want to host your app on GitHub Pages:

### 1. Install gh-pages package:

```bash
npm install --save-dev gh-pages
```

### 2. Update `package.json`:

Add this script to the `"scripts"` section:

```json
"deploy": "npm run build && gh-pages -d dist"
```

### 3. Update `vite.config.js`:

Change the export to:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/do-these/',
})
```

(Replace `do-these` with your actual repository name)

### 4. Deploy:

```bash
npm run deploy
```

### 5. Enable GitHub Pages:

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll to "Pages" in the left sidebar
4. Under "Source", select "gh-pages" branch
5. Click "Save"
6. Your app will be available at: `https://YOUR_USERNAME.github.io/do-these/`

---

## Future Updates

Whenever you make changes and want to push them:

```bash
git add .
git commit -m "Your commit message describing the changes"
git push
```

