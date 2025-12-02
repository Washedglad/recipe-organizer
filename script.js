// Recipe Organizer Application
class RecipeOrganizer {
    constructor() {
        this.recipes = this.loadRecipes();
        this.currentEditingId = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderRecipes();
    }

    setupEventListeners() {
        // Add recipe button
        document.getElementById('addRecipeBtn').addEventListener('click', () => {
            this.openAddModal();
        });

        // Modal close buttons
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                this.closeModal(modal);
            });
        });

        // Cancel button
        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.closeModal(document.getElementById('recipeModal'));
        });

        // Form submission
        document.getElementById('recipeForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveRecipe();
        });

        // Search functionality
        document.getElementById('searchInput').addEventListener('input', () => {
            this.renderRecipes();
        });

        // Category filter
        document.getElementById('categoryFilter').addEventListener('change', () => {
            this.renderRecipes();
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target);
            }
        });

        // Edit and delete buttons (will be set up dynamically)
        document.getElementById('editRecipeBtn').addEventListener('click', () => {
            if (this.currentEditingId !== null) {
                this.editRecipe(this.currentEditingId);
            }
        });

        document.getElementById('deleteRecipeBtn').addEventListener('click', () => {
            if (this.currentEditingId !== null) {
                this.deleteRecipe(this.currentEditingId);
            }
        });
    }

    loadRecipes() {
        const stored = localStorage.getItem('recipes');
        return stored ? JSON.parse(stored) : [];
    }

    saveRecipes() {
        localStorage.setItem('recipes', JSON.stringify(this.recipes));
    }

    openAddModal() {
        this.currentEditingId = null;
        document.getElementById('modalTitle').textContent = 'Add New Recipe';
        document.getElementById('recipeForm').reset();
        this.openModal(document.getElementById('recipeModal'));
    }

    openModal(modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeModal(modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        this.currentEditingId = null;
    }

    saveRecipe() {
        const recipe = {
            id: this.currentEditingId || Date.now().toString(),
            name: document.getElementById('recipeName').value.trim(),
            category: document.getElementById('recipeCategory').value,
            prepTime: parseInt(document.getElementById('recipePrepTime').value) || 0,
            cookTime: parseInt(document.getElementById('recipeCookTime').value) || 0,
            servings: parseInt(document.getElementById('recipeServings').value) || 0,
            ingredients: document.getElementById('recipeIngredients').value.trim(),
            instructions: document.getElementById('recipeInstructions').value.trim(),
            notes: document.getElementById('recipeNotes').value.trim(),
            createdAt: this.currentEditingId 
                ? this.recipes.find(r => r.id === this.currentEditingId)?.createdAt || new Date().toISOString()
                : new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        if (this.currentEditingId) {
            // Update existing recipe
            const index = this.recipes.findIndex(r => r.id === this.currentEditingId);
            if (index !== -1) {
                this.recipes[index] = recipe;
            }
        } else {
            // Add new recipe
            this.recipes.push(recipe);
        }

        this.saveRecipes();
        this.renderRecipes();
        this.closeModal(document.getElementById('recipeModal'));
    }

    editRecipe(id) {
        const recipe = this.recipes.find(r => r.id === id);
        if (!recipe) return;

        this.currentEditingId = id;
        document.getElementById('modalTitle').textContent = 'Edit Recipe';
        document.getElementById('recipeName').value = recipe.name;
        document.getElementById('recipeCategory').value = recipe.category;
        document.getElementById('recipePrepTime').value = recipe.prepTime || '';
        document.getElementById('recipeCookTime').value = recipe.cookTime || '';
        document.getElementById('recipeServings').value = recipe.servings || '';
        document.getElementById('recipeIngredients').value = recipe.ingredients;
        document.getElementById('recipeInstructions').value = recipe.instructions;
        document.getElementById('recipeNotes').value = recipe.notes || '';

        this.closeModal(document.getElementById('viewModal'));
        this.openModal(document.getElementById('recipeModal'));
    }

    deleteRecipe(id) {
        if (confirm('Are you sure you want to delete this recipe?')) {
            this.recipes = this.recipes.filter(r => r.id !== id);
            this.saveRecipes();
            this.renderRecipes();
            this.closeModal(document.getElementById('viewModal'));
        }
    }

    viewRecipe(id) {
        const recipe = this.recipes.find(r => r.id === id);
        if (!recipe) return;

        this.currentEditingId = id;
        const content = document.getElementById('viewRecipeContent');
        
        // Format ingredients
        const ingredientsList = recipe.ingredients
            .split(/[,\n]/)
            .map(ing => ing.trim())
            .filter(ing => ing.length > 0)
            .map(ing => `<li>${ing}</li>`)
            .join('');

        content.innerHTML = `
            <h2>${this.escapeHtml(recipe.name)}</h2>
            <div class="recipe-info">
                <div class="info-item">
                    <div class="info-label">Category</div>
                    <div class="info-value">${this.escapeHtml(recipe.category)}</div>
                </div>
                ${recipe.prepTime > 0 ? `
                <div class="info-item">
                    <div class="info-label">Prep Time</div>
                    <div class="info-value">${recipe.prepTime} min</div>
                </div>
                ` : ''}
                ${recipe.cookTime > 0 ? `
                <div class="info-item">
                    <div class="info-label">Cook Time</div>
                    <div class="info-value">${recipe.cookTime} min</div>
                </div>
                ` : ''}
                ${recipe.servings > 0 ? `
                <div class="info-item">
                    <div class="info-label">Servings</div>
                    <div class="info-value">${recipe.servings}</div>
                </div>
                ` : ''}
            </div>
            <div class="section">
                <h3>Ingredients</h3>
                <ul class="ingredients-list">${ingredientsList}</ul>
            </div>
            <div class="section">
                <h3>Instructions</h3>
                <div class="section-content">${this.escapeHtml(recipe.instructions)}</div>
            </div>
            ${recipe.notes ? `
            <div class="section">
                <h3>Notes</h3>
                <div class="section-content">${this.escapeHtml(recipe.notes)}</div>
            </div>
            ` : ''}
        `;

        this.openModal(document.getElementById('viewModal'));
    }

    getFilteredRecipes() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
        const categoryFilter = document.getElementById('categoryFilter').value;

        return this.recipes.filter(recipe => {
            const matchesSearch = !searchTerm || 
                recipe.name.toLowerCase().includes(searchTerm) ||
                recipe.ingredients.toLowerCase().includes(searchTerm) ||
                recipe.instructions.toLowerCase().includes(searchTerm);
            
            const matchesCategory = !categoryFilter || recipe.category === categoryFilter;

            return matchesSearch && matchesCategory;
        });
    }

    renderRecipes() {
        const container = document.getElementById('recipesContainer');
        const emptyState = document.getElementById('emptyState');
        const filteredRecipes = this.getFilteredRecipes();

        if (filteredRecipes.length === 0) {
            container.innerHTML = '';
            emptyState.style.display = 'block';
            if (this.recipes.length === 0) {
                emptyState.textContent = 'No recipes yet. Add your first recipe to get started!';
            } else {
                emptyState.textContent = 'No recipes match your search criteria.';
            }
            return;
        }

        emptyState.style.display = 'none';
        container.innerHTML = filteredRecipes.map(recipe => this.createRecipeCard(recipe)).join('');
        
        // Attach event listeners to recipe cards
        container.querySelectorAll('.recipe-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't trigger if clicking on action buttons
                if (!e.target.closest('.recipe-actions')) {
                    const id = card.dataset.id;
                    this.viewRecipe(id);
                }
            });
        });

        // Attach event listeners to action buttons
        container.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = e.target.closest('.recipe-card').dataset.id;
                this.editRecipe(id);
            });
        });

        container.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = e.target.closest('.recipe-card').dataset.id;
                this.deleteRecipe(id);
            });
        });
    }

    createRecipeCard(recipe) {
        const ingredientsPreview = recipe.ingredients
            .split(/[,\n]/)
            .slice(0, 3)
            .map(ing => ing.trim())
            .filter(ing => ing.length > 0)
            .join(', ');
        
        const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);

        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <div class="recipe-header">
                    <div>
                        <div class="recipe-title">${this.escapeHtml(recipe.name)}</div>
                        <span class="recipe-category">${this.escapeHtml(recipe.category)}</span>
                    </div>
                </div>
                <div class="recipe-meta">
                    ${recipe.prepTime > 0 ? `<span>⏱️ Prep: ${recipe.prepTime} min</span>` : ''}
                    ${recipe.cookTime > 0 ? `<span>🔥 Cook: ${recipe.cookTime} min</span>` : ''}
                    ${totalTime > 0 ? `<span>⏰ Total: ${totalTime} min</span>` : ''}
                    ${recipe.servings > 0 ? `<span>👥 Serves: ${recipe.servings}</span>` : ''}
                </div>
                <div class="recipe-ingredients-preview">
                    ${this.escapeHtml(ingredientsPreview)}${recipe.ingredients.split(/[,\n]/).length > 3 ? '...' : ''}
                </div>
                <div class="recipe-actions">
                    <button class="btn btn-secondary edit-btn">Edit</button>
                    <button class="btn btn-danger delete-btn">Delete</button>
                </div>
            </div>
        `;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RecipeOrganizer();
});

