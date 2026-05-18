// Centralized Data Controller
const DataManager = {
    // Save data to browser storage
    save(key, data) {
        const existing = JSON.parse(localStorage.getItem(key)) || [];
        existing.push(data);
        localStorage.setItem(key, JSON.stringify(existing));
    },

    // Retrieve data based on Role/ID
    fetch(key, userId = null) {
        const data = JSON.parse(localStorage.getItem(key)) || [];
        return userId ? data.filter(item => item.ownerId === userId) : data;
    },

    // Interface Switcher
    initInterface(role) {
        const adminElements = document.querySelectorAll('.admin-only');
        const userElements = document.querySelectorAll('.user-only');
        
        if (role === 'admin') {
            adminElements.forEach(el => el.style.display = 'block');
            userElements.forEach(el => el.style.display = 'none');
        } else {
            adminElements.forEach(el => el.style.display = 'none');
            userElements.forEach(el => el.style.display = 'block');
        }
    }
};