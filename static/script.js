// API Base URL
const API_URL = '/api/animals';

// State management
let animals = [];
let editingAnimalId = null;

// DOM Elements
const animalForm = document.getElementById('animal-form');
const animalsList = document.getElementById('animals-list');
const searchInput = document.getElementById('search-input');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadAnimals();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    animalForm.addEventListener('submit', handleFormSubmit);
    cancelBtn.addEventListener('click', resetForm);
    searchInput.addEventListener('input', filterAnimals);
}

// Load all animals
async function loadAnimals() {
    try {
        const response = await fetch(API_URL);
        animals = await response.json();
        displayAnimals(animals);
    } catch (error) {
        showError('Failed to load animals. Please refresh the page.');
        console.error('Error loading animals:', error);
    }
}

// Display animals
function displayAnimals(animalsToDisplay) {
    if (animalsToDisplay.length === 0) {
        animalsList.innerHTML = '<div class="empty-state">No animals found. Add your first animal!</div>';
        return;
    }

    animalsList.innerHTML = animalsToDisplay.map(animal => `
        <div class="animal-card">
            <div class="animal-header">
                <div class="animal-name">${escapeHtml(animal.name)}</div>
                <div class="animal-actions">
                    <button class="btn btn-edit" onclick="editAnimal(${animal.id})">Edit</button>
                    <button class="btn btn-delete" onclick="deleteAnimal(${animal.id})">Delete</button>
                </div>
            </div>
            <div class="animal-info">
                <div class="info-item">
                    <span class="info-label">Species</span>
                    <span class="info-value">${escapeHtml(animal.species)}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Habitat</span>
                    <span class="info-value">${escapeHtml(animal.habitat)}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Age</span>
                    <span class="info-value">${animal.age} years</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Health Status</span>
                    <span class="health-badge health-${animal.health.toLowerCase()}">${escapeHtml(animal.health)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter animals based on search
function filterAnimals() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const filtered = animals.filter(animal => 
        animal.name.toLowerCase().includes(searchTerm) ||
        animal.species.toLowerCase().includes(searchTerm) ||
        animal.habitat.toLowerCase().includes(searchTerm)
    );
    displayAnimals(filtered);
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const animalData = {
        name: document.getElementById('name').value.trim(),
        species: document.getElementById('species').value.trim(),
        habitat: document.getElementById('habitat').value,
        age: parseInt(document.getElementById('age').value),
        health: document.getElementById('health').value
    };

    try {
        if (editingAnimalId) {
            await updateAnimal(editingAnimalId, animalData);
            showMessage('Animal updated successfully!', 'success');
        } else {
            await addAnimal(animalData);
            showMessage('Animal added successfully!', 'success');
        }
        
        resetForm();
        await loadAnimals();
    } catch (error) {
        showError('Failed to save animal. Please try again.');
        console.error('Error saving animal:', error);
    }
}

// Add new animal
async function addAnimal(animalData) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(animalData)
    });

    if (!response.ok) {
        throw new Error('Failed to add animal');
    }

    return await response.json();
}

// Update animal
async function updateAnimal(id, animalData) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(animalData)
    });

    if (!response.ok) {
        throw new Error('Failed to update animal');
    }

    return await response.json();
}

// Edit animal
function editAnimal(id) {
    const animal = animals.find(a => a.id === id);
    if (!animal) return;

    editingAnimalId = id;
    document.getElementById('animal-id').value = id;
    document.getElementById('name').value = animal.name;
    document.getElementById('species').value = animal.species;
    document.getElementById('habitat').value = animal.habitat;
    document.getElementById('age').value = animal.age;
    document.getElementById('health').value = animal.health;

    formTitle.textContent = 'Edit Animal';
    submitBtn.textContent = 'Update Animal';
    cancelBtn.style.display = 'block';

    // Scroll to form
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// Delete animal
async function deleteAnimal(id) {
    if (!confirm('Are you sure you want to delete this animal?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete animal');
        }

        showMessage('Animal deleted successfully!', 'success');
        await loadAnimals();
    } catch (error) {
        showError('Failed to delete animal. Please try again.');
        console.error('Error deleting animal:', error);
    }
}

// Reset form
function resetForm() {
    animalForm.reset();
    editingAnimalId = null;
    document.getElementById('animal-id').value = '';
    formTitle.textContent = 'Add New Animal';
    submitBtn.textContent = 'Add Animal';
    cancelBtn.style.display = 'none';
}

// Show message
function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    
    const formSection = document.querySelector('.form-section');
    formSection.insertBefore(messageDiv, formSection.firstChild);

    // Auto remove after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Show error
function showError(message) {
    showMessage(message, 'error');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

