# Recipe Organizer

A beautiful, modern web application for organizing and managing your recipe collection.

## Features

- ✨ **Add Recipes**: Create new recipes with detailed information
- 📝 **Edit Recipes**: Update existing recipes easily
- 🗑️ **Delete Recipes**: Remove recipes you no longer need
- 🔍 **Search**: Find recipes by name, ingredients, or instructions
- 🏷️ **Categories**: Organize recipes by category (Breakfast, Lunch, Dinner, Dessert, Snack, Beverage)
- 💾 **Local Storage**: All recipes are saved locally in your browser
- 📱 **Responsive Design**: Works beautifully on desktop, tablet, and mobile devices

## Getting Started

1. Open `index.html` in your web browser
2. Click "Add New Recipe" to create your first recipe
3. Fill in the recipe details and save
4. Click on any recipe card to view full details
5. Use the search bar and category filter to find specific recipes

## Recipe Information

Each recipe can include:
- **Name**: Recipe title
- **Category**: Breakfast, Lunch, Dinner, Dessert, Snack, or Beverage
- **Prep Time**: Preparation time in minutes
- **Cook Time**: Cooking time in minutes
- **Servings**: Number of servings
- **Ingredients**: List of ingredients (separated by commas or new lines)
- **Instructions**: Step-by-step cooking instructions
- **Notes**: Additional tips or notes

## Browser Compatibility

This application uses modern web technologies and works best in:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Data Storage

All recipes are stored locally in your browser using localStorage. Your data will persist between sessions, but will be cleared if you clear your browser data.

## Customization

You can customize the appearance by editing `styles.css`. The color scheme and styling can be easily modified using CSS variables defined at the top of the file.

## Deploying to GitHub

To push this project to GitHub:

1. **Install Git** (if not already installed):
   - Download from [git-scm.com](https://git-scm.com/download/win)
   - Or install via GitHub Desktop

2. **Initialize Git repository**:
   ```bash
   cd recipe-organizer
   git init
   git add .
   git commit -m "Initial commit: Recipe Organizer"
   ```

3. **Create a new repository on GitHub**:
   - Go to [github.com](https://github.com) and sign in
   - Click the "+" icon → "New repository"
   - Name it (e.g., "recipe-organizer")
   - Don't initialize with README (we already have one)
   - Click "Create repository"

4. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/recipe-organizer.git
   git branch -M main
   git push -u origin main
   ```
   (Replace `YOUR_USERNAME` with your GitHub username)

5. **Enable GitHub Pages** (optional, to host the site):
   - Go to your repository on GitHub
   - Click "Settings" → "Pages"
   - Under "Source", select "main" branch and "/ (root)"
   - Click "Save"
   - Your site will be available at `https://YOUR_USERNAME.github.io/recipe-organizer/`

