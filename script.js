// ============================================
// DATA STORAGE - All data stored in arrays
// ============================================

// Arrays to store all business data
const drones = [];
const tractors = [];
const exports = [];
const workers = [];

// Array to store community volunteers
const communityVolunteers = [];

// ============================================
// INITIALIZATION - Set up event listeners
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Navigation tab switching
    setupNavigation();
    
    // Form submissions
    setupForms();
    
    // Initial render of customer section
    renderCustomerSection();
});

// ============================================
// NAVIGATION - Switch between sections
// ============================================

function setupNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const sections = document.querySelectorAll('.content-section');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            
            // Remove active class from all buttons and sections
            tabButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked button and corresponding section
            this.classList.add('active');
            document.getElementById(`${targetSection}-section`).classList.add('active');
            
            // Re-render customer section when switching to it
            if (targetSection === 'customer') {
                renderCustomerSection();
            }
        });
    });
}

// ============================================
// FORM HANDLING - Setup all form submissions
// ============================================

function setupForms() {
    // Drone form
    document.getElementById('drone-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveDrone();
    });
    
    // Tractor form
    document.getElementById('tractor-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveTractor();
    });
    
    // Export crops form
    document.getElementById('export-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveExport();
    });
    
    // Worker form
    document.getElementById('worker-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveWorker();
    });
    
    // Volunteer form
    document.getElementById('volunteer-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveVolunteer();
    });
    
    // Weather form
    document.getElementById('weather-form').addEventListener('submit', function(e) {
        e.preventDefault();
        getCropSuggestion();
    });
}

// ============================================
// BUSINESS SECTION - Save functions
// ============================================

function saveDrone() {
    const price = parseFloat(document.getElementById('drone-price').value);
    const picture = document.getElementById('drone-picture').value.trim();
    const version = document.getElementById('drone-version').value.trim();
    
    // Basic validation
    if (!price || !picture || !version) {
        showMessage('drone-message', 'Please fill all fields!', false);
        return;
    }
    
    // Create drone object and add to array
    const drone = {
        id: Date.now(), // Simple ID generation
        price: price,
        picture: picture,
        version: version
    };
    
    drones.push(drone);
    
    // Clear form and show success message
    document.getElementById('drone-form').reset();
    showMessage('drone-message', 'Drone saved successfully!', true);
}

function saveTractor() {
    const price = parseFloat(document.getElementById('tractor-price').value);
    const picture = document.getElementById('tractor-picture').value.trim();
    const version = document.getElementById('tractor-version').value.trim();
    
    if (!price || !picture || !version) {
        showMessage('tractor-message', 'Please fill all fields!', false);
        return;
    }
    
    const tractor = {
        id: Date.now(),
        price: price,
        picture: picture,
        version: version
    };
    
    tractors.push(tractor);
    
    document.getElementById('tractor-form').reset();
    showMessage('tractor-message', 'Tractor saved successfully!', true);
}

function saveExport() {
    const crop = document.getElementById('export-crop').value.trim();
    const price = parseFloat(document.getElementById('export-price').value);
    const picture = document.getElementById('export-picture').value.trim();
    
    if (!crop || !price || !picture) {
        showMessage('export-message', 'Please fill all fields!', false);
        return;
    }
    
    const exportCrop = {
        id: Date.now(),
        crop: crop,
        price: price,
        picture: picture
    };
    
    exports.push(exportCrop);
    
    document.getElementById('export-form').reset();
    showMessage('export-message', 'Export crop saved successfully!', true);
}

function saveWorker() {
    const name = document.getElementById('worker-name').value.trim();
    const age = parseInt(document.getElementById('worker-age').value);
    const experience = parseInt(document.getElementById('worker-experience').value);
    const skills = document.getElementById('worker-skills').value.trim();
    const contact = document.getElementById('worker-contact').value.trim();
    
    if (!name || !age || !experience || !skills || !contact) {
        showMessage('worker-message', 'Please fill all fields!', false);
        return;
    }
    
    const worker = {
        id: Date.now(),
        name: name,
        age: age,
        experience: experience,
        skills: skills,
        contact: contact
    };
    
    workers.push(worker);
    
    document.getElementById('worker-form').reset();
    showMessage('worker-message', 'Worker saved successfully!', true);
}

// ============================================
// COMMUNITIES SECTION - Save volunteer
// ============================================

function saveVolunteer() {
    const name = document.getElementById('volunteer-name').value.trim();
    const age = parseInt(document.getElementById('volunteer-age').value);
    const contact = document.getElementById('volunteer-contact').value.trim();
    
    if (!name || !age || !contact) {
        showMessage('volunteer-message', 'Please fill all fields!', false);
        return;
    }
    
    const volunteer = {
        id: Date.now(),
        name: name,
        age: age,
        contact: contact
    };
    
    communityVolunteers.push(volunteer);
    
    document.getElementById('volunteer-form').reset();
    showMessage('volunteer-message', 'Community volunteer saved successfully!', true);
}

// ============================================
// CUSTOMER SECTION - Render all data
// ============================================

function renderCustomerSection() {
    renderDrones();
    renderTractors();
    renderExports();
    renderWorkers();
    renderVolunteers();
}

function renderDrones() {
    const container = document.getElementById('drones-display');
    
    if (drones.length === 0) {
        container.innerHTML = '<div class="empty-message">No drones available yet. Add some in the Business section!</div>';
        return;
    }
    
    container.innerHTML = drones.map(drone => `
        <div class="data-card">
            <img src="${drone.picture}" alt="${drone.version}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <h4>${drone.version}</h4>
            <p class="price">$${drone.price.toFixed(2)}</p>
        </div>
    `).join('');
}

function renderTractors() {
    const container = document.getElementById('tractors-display');
    
    if (tractors.length === 0) {
        container.innerHTML = '<div class="empty-message">No tractors available yet. Add some in the Business section!</div>';
        return;
    }
    
    container.innerHTML = tractors.map(tractor => `
        <div class="data-card">
            <img src="${tractor.picture}" alt="${tractor.version}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <h4>${tractor.version}</h4>
            <p class="price">$${tractor.price.toFixed(2)}</p>
        </div>
    `).join('');
}

function renderExports() {
    const container = document.getElementById('exports-display');
    
    if (exports.length === 0) {
        container.innerHTML = '<div class="empty-message">No export crops available yet. Add some in the Business section!</div>';
        return;
    }
    
    container.innerHTML = exports.map(exportCrop => `
        <div class="data-card">
            <img src="${exportCrop.picture}" alt="${exportCrop.crop}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <h4>${exportCrop.crop}</h4>
            <p class="price">$${exportCrop.price.toFixed(2)}</p>
        </div>
    `).join('');
}

function renderWorkers() {
    const container = document.getElementById('workers-display');
    
    if (workers.length === 0) {
        container.innerHTML = '<div class="empty-message">No workers available yet. Add some in the Business section!</div>';
        return;
    }
    
    container.innerHTML = workers.map(worker => `
        <div class="data-card">
            <h4>${worker.name}</h4>
            <p><span class="label">Age:</span> ${worker.age} years</p>
            <p><span class="label">Experience:</span> ${worker.experience} years</p>
            <p><span class="label">Skills:</span> ${worker.skills}</p>
            <p><span class="label">Contact:</span> ${worker.contact}</p>
        </div>
    `).join('');
}

function renderVolunteers() {
    const container = document.getElementById('volunteers-display');
    
    if (communityVolunteers.length === 0) {
        container.innerHTML = '<div class="empty-message">No community volunteers registered yet. Add some in the Communities section!</div>';
        return;
    }
    
    container.innerHTML = communityVolunteers.map(volunteer => `
        <div class="data-card">
            <h4>${volunteer.name}</h4>
            <p><span class="label">Age:</span> ${volunteer.age} years</p>
            <p><span class="label">Contact:</span> ${volunteer.contact}</p>
        </div>
    `).join('');
}

// ============================================
// AI WEATHER DASHBOARD - Crop suggestions
// ============================================

function getCropSuggestion() {
    const location = document.getElementById('location').value.trim();
    const temperature = parseFloat(document.getElementById('temperature').value);
    const rainChance = document.getElementById('rain-chance').value;
    
    if (!location || !temperature || !rainChance) {
        alert('Please fill all weather fields!');
        return;
    }
    
    // Rule-based crop suggestion logic
    let suggestedCrops = [];
    let weatherSummary = '';
    
    // Determine weather conditions
    if (temperature < 20) {
        weatherSummary = `Cold weather (${temperature}°C) with ${rainChance} rain chance.`;
        if (rainChance === 'high' || rainChance === 'medium') {
            suggestedCrops = ['Wheat', 'Barley', 'Potatoes', 'Carrots'];
        } else {
            suggestedCrops = ['Wheat', 'Barley', 'Oats'];
        }
    } else if (temperature >= 20 && temperature <= 30) {
        weatherSummary = `Moderate weather (${temperature}°C) with ${rainChance} rain chance.`;
        if (rainChance === 'high' || rainChance === 'medium') {
            suggestedCrops = ['Rice', 'Maize', 'Soybean', 'Cotton', 'Sugarcane'];
        } else {
            suggestedCrops = ['Maize', 'Soybean', 'Sunflower', 'Groundnut'];
        }
    } else {
        weatherSummary = `Hot weather (${temperature}°C) with ${rainChance} rain chance.`;
        if (rainChance === 'high') {
            suggestedCrops = ['Rice', 'Sugarcane', 'Banana', 'Coconut'];
        } else if (rainChance === 'medium') {
            suggestedCrops = ['Millets', 'Groundnut', 'Cotton', 'Sesame'];
        } else {
            suggestedCrops = ['Millets', 'Groundnut', 'Sorghum', 'Pearl Millet'];
        }
    }
    
    // Display results
    const resultsDiv = document.getElementById('weather-results');
    resultsDiv.innerHTML = `
        <h4>Weather Summary for ${location}</h4>
        <div class="weather-summary">
            <p><strong>${weatherSummary}</strong></p>
        </div>
        <h4>Suggested Crops:</h4>
        <ul class="suggested-crops">
            ${suggestedCrops.map(crop => `<li>${crop}</li>`).join('')}
        </ul>
    `;
    resultsDiv.classList.add('active');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showMessage(elementId, message, isSuccess) {
    const messageDiv = document.getElementById(elementId);
    messageDiv.textContent = message;
    messageDiv.className = `message ${isSuccess ? 'success' : ''}`;
    
    // Hide message after 3 seconds
    setTimeout(() => {
        messageDiv.classList.remove('success');
        messageDiv.textContent = '';
    }, 3000);
}

