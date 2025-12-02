# GitHub Setup Instructions

## Step 1: Create Repository on GitHub

1. Go to: https://github.com/new
2. Repository name: `recipe-organizer`
3. Choose Public or Private
4. **DO NOT** check "Initialize this repository with a README"
5. Click "Create repository"

## Step 2: Run These Commands

After creating the repository, run these commands in PowerShell from the `recipe-organizer` folder:

```powershell
# Make sure you're in the recipe-organizer directory
cd C:\Users\avery\Documents\recipe-organizer

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Recipe Organizer"

# Add remote (replace Washedglad with your actual GitHub username if different)
git remote add origin https://github.com/Washedglad/recipe-organizer.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## Troubleshooting

If you get authentication errors:
- You may need to use a Personal Access Token instead of password
- Or use GitHub Desktop for easier authentication

If the repository already exists but you get an error:
- Check the repository name matches exactly
- Make sure you have write access to the repository

