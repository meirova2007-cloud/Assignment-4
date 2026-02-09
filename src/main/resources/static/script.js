const API_BASE_URL = 'http://localhost:8081/api';
const addPetForm = document.getElementById('addPetForm');
const adopterForm = document.getElementById('adopterForm');
const editPetForm = document.getElementById('editPetForm');
const petsList = document.getElementById('petsList');
const refreshBtn = document.getElementById('refreshBtn');
const editModal = document.getElementById('editModal');
const closeModal = document.querySelector('.close');
const messageBox = document.getElementById('messageBox');
function showMenu() {
    document.getElementById('mainMenu').style.display = 'block';
    document.getElementById('availablePetsSection').classList.add('hidden');
    document.getElementById('addPetSection').classList.add('hidden');
    document.getElementById('editPetSection').classList.add('hidden');
    document.getElementById('registerAdopterSection').classList.add('hidden');
}
function showSection(section) {
    document.getElementById('mainMenu').style.display = 'none';
    document.getElementById('availablePetsSection').classList.add('hidden');
    document.getElementById('addPetSection').classList.add('hidden');
    document.getElementById('editPetSection').classList.add('hidden');
    document.getElementById('registerAdopterSection').classList.add('hidden');
    if (section === 'availablePets') {
        document.getElementById('availablePetsSection').classList.remove('hidden');
        loadPets();
    } else if (section === 'addPet') {
        document.getElementById('addPetSection').classList.remove('hidden');
    } else if (section === 'editPet') {
        document.getElementById('editPetSection').classList.remove('hidden');
        loadPetsForEdit();
    } else if (section === 'registerAdopter') {
        document.getElementById('registerAdopterSection').classList.remove('hidden');
    }
}
document.addEventListener('DOMContentLoaded', () => {
    addPetForm.addEventListener('submit', handleAddPet);
    adopterForm.addEventListener('submit', handleRegisterAdopter);
    editPetForm.addEventListener('submit', handleEditPet);
    refreshBtn.addEventListener('click', loadPets);
    closeModal.addEventListener('click', () => editModal.style.display = 'none');
    window.addEventListener('click', (e) => {
        if (e.target === editModal) {
            editModal.style.display = 'none';
        }
    });
});
function showMessage(message, type = 'success') {
    messageBox.textContent = message;
    messageBox.className = `message ${type} show`;
    
    setTimeout(() => {
        messageBox.classList.remove('show');
    }, 3000);
}
async function loadPets() {
    try {
        petsList.innerHTML = '<div class="loading">Loading pets...</div>';
        const response = await fetch(`${API_BASE_URL}/petsh`);
        if (!response.ok) {
            throw new Error('Failed to fetch pets');
        }
        const pets = await response.json();
        if (pets.length === 0) {
            petsList.innerHTML = '<div class="loading">No pets available yet</div>';
            return;
        }
        displayPets(pets);
    } catch (error) {
        console.error('Error loading pets:', error);
        petsList.innerHTML = '<div class="loading">Error loading pets. Make sure the server is running.</div>';
        showMessage('Error loading pets', 'error');
    }
}
function displayPets(pets) {
    petsList.innerHTML = '';
    pets.forEach(pet => {
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        const statusClass = pet.adopted ? 'adopted' : 'available';
        const statusText = pet.adopted ? 'Adopted' : 'Available';
        petCard.innerHTML = `
            <h3>${pet.name}</h3>
            <span class="pet-status ${statusClass}">${statusText}</span>
            <div class="pet-info">
                <p><strong>Species:</strong> ${pet.species}</p>
                <p><strong>Age:</strong> ${pet.age} years</p>
                <p><strong>Description:</strong> ${pet.description || 'No description'}</p>
                <p><strong>ID:</strong> ${pet.id}</p>
            </div>
            <div class="pet-actions">
                <button onclick="openEditModal(${pet.id}, ${pet.age}, '${escapeHtml(pet.description || '')}')">Edit</button>
                <button onclick="deletePet(${pet.id})">Delete</button>
            </div>
        `;
        petsList.appendChild(petCard);
    });
}
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/'/g, "\\'");
}
async function handleAddPet(e) {
    e.preventDefault();
    const petData = {
        name: document.getElementById('petName').value,
        species: document.getElementById('petSpecies').value,
        age: parseInt(document.getElementById('petAge').value),
        description: document.getElementById('petDescription').value
    };
    const shelterId = parseInt(document.getElementById('shelterId').value);
    try {
        const response = await fetch(`${API_BASE_URL}/petsh?shelterId=${shelterId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(petData)
        });
        const message = await response.text();
        if (response.ok) {
            showMessage(message, 'success');
            addPetForm.reset();
            setTimeout(() => showMenu(), 1500);
        } else {
            showMessage('Error adding pet', 'error');
        }
    } catch (error) {
        console.error('Error adding pet:', error);
        showMessage('Error connecting to server', 'error');
    }
}
async function handleRegisterAdopter(e) {
    e.preventDefault();
    const adopterData = {
        fullName: document.getElementById('adopterName').value,
        phoneNumber: document.getElementById('adopterPhone').value
    };
    try {
        const response = await fetch(`${API_BASE_URL}/adopters`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(adopterData)
        });
        const message = await response.text();
        
        if (response.ok) {
            showMessage(message, 'success');
            adopterForm.reset();
            setTimeout(() => showMenu(), 1500);
        } else {
            showMessage('Error registering adopter', 'error');
        }
    } catch (error) {
        console.error('Error registering adopter:', error);
        showMessage('Error connecting to server', 'error');
    }
}
function openEditModal(id, age, description) {
    document.getElementById('editPetId').value = id;
    document.getElementById('editPetAge').value = age;
    document.getElementById('editPetDescription').value = description;
    editModal.style.display = 'block';
}
async function handleEditPet(e) {
    e.preventDefault();
    const petId = document.getElementById('editPetId').value;
    const petData = {
        age: parseInt(document.getElementById('editPetAge').value),
        description: document.getElementById('editPetDescription').value
    };
    try {
        const response = await fetch(`${API_BASE_URL}/petsh/${petId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(petData)
        });
        const message = await response.text();
        if (response.ok) {
            showMessage(message, 'success');
            editModal.style.display = 'none';
            loadPetsForEdit();
        } else {
            showMessage('Error updating pet', 'error');
        }
    } catch (error) {
        console.error('Error updating pet:', error);
        showMessage('Error connecting to server', 'error');
    }
}
async function deletePet(id) {
    if (!confirm('Are you sure you want to delete this pet?')) {
        return;
    }
    try {
        const response = await fetch(`${API_BASE_URL}/petsh/${id}`, {
            method: 'DELETE'
        });
        const message = await response.text();
        if (response.ok) {
            showMessage(message, 'success');
            loadPets();
        } else {
            showMessage('Error deleting pet', 'error');
        }
    } catch (error) {
        console.error('Error deleting pet:', error);
        showMessage('Error connecting to server', 'error');
    }
}
async function loadPetsForEdit() {
    try {
        const editPetsList = document.getElementById('editPetsList');
        editPetsList.innerHTML = '<div class="loading">Loading pets...</div>';
        
        const response = await fetch(`${API_BASE_URL}/petsh`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch pets');
        }
        const pets = await response.json();
        
        if (pets.length === 0) {
            editPetsList.innerHTML = '<div class="loading">No pets available to edit</div>';
            return;
        }
        displayPetsForEdit(pets);
    } catch (error) {
        console.error('Error loading pets:', error);
        document.getElementById('editPetsList').innerHTML = '<div class="loading">Error loading pets. Make sure the server is running.</div>';
        showMessage('Error loading pets', 'error');
    }
}
function displayPetsForEdit(pets) {
    const editPetsList = document.getElementById('editPetsList');
    editPetsList.innerHTML = '';
    pets.forEach(pet => {
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        const statusClass = pet.adopted ? 'adopted' : 'available';
        const statusText = pet.adopted ? 'Adopted' : 'Available';
        petCard.innerHTML = `
            <h3>${pet.name}</h3>
            <span class="pet-status ${statusClass}">${statusText}</span>
            <div class="pet-info">
                <p><strong>Species:</strong> ${pet.species}</p>
                <p><strong>Age:</strong> ${pet.age} years</p>
                <p><strong>Description:</strong> ${pet.description || 'No description'}</p>
                <p><strong>ID:</strong> ${pet.id}</p>
            </div>
            <div class="pet-actions">
                <button onclick="openEditModal(${pet.id}, ${pet.age}, '${escapeHtml(pet.description || '')}')">Edit</button>
            </div>
        `;
        editPetsList.appendChild(petCard);
    });
}
