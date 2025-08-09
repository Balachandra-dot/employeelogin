// Employee Management System JavaScript

// Sample employee data (in a real application, this would come from a database)
let employees = [
    {
        id: "EMP001",
        name: "John Smith",
        designation: "Software Engineer",
        experience: 3.5,
        salary: 75000,
        address: "123 Main Street, Tech City, TC 12345"
    },
    {
        id: "EMP002",
        name: "Sarah Johnson",
        designation: "Senior Developer",
        experience: 6.2,
        salary: 95000,
        address: "456 Oak Avenue, Developer Town, DT 67890"
    },
    {
        id: "EMP003",
        name: "Michael Brown",
        designation: "Project Manager",
        experience: 8.0,
        salary: 110000,
        address: "789 Pine Road, Management City, MC 11111"
    },
    {
        id: "EMP004",
        name: "Emily Davis",
        designation: "HR Manager",
        experience: 5.5,
        salary: 85000,
        address: "321 Elm Street, HR Village, HV 22222"
    },
    {
        id: "EMP005",
        name: "David Wilson",
        designation: "Designer",
        experience: 4.8,
        salary: 70000,
        address: "654 Maple Drive, Design District, DD 33333"
    }
];

// DOM elements
const loginSection = document.getElementById('loginSection');
const dashboardSection = document.getElementById('dashboardSection');
const loginForm = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');
const addEmployeeBtn = document.getElementById('addEmployeeBtn');
const employeeModal = document.getElementById('employeeModal');
const employeeForm = document.getElementById('employeeForm');
const closeModal = document.querySelector('.close');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');
const designationFilter = document.getElementById('designationFilter');
const experienceFilter = document.getElementById('experienceFilter');

// Login functionality
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simple authentication (in real app, this would be server-side)
    if (username === 'admin' && password === 'admin123') {
        loginSection.style.display = 'none';
        dashboardSection.style.display = 'block';
        loadDashboard();
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Invalid credentials! Please try again.', 'error');
    }
});

// Logout functionality
logoutBtn.addEventListener('click', function() {
    dashboardSection.style.display = 'none';
    loginSection.style.display = 'block';
    document.getElementById('username').focus();
    showNotification('Logged out successfully!', 'success');
});

// Load dashboard data
function loadDashboard() {
    updateStats();
    renderEmployeesTable(employees);
}

// Update statistics
function updateStats() {
    const totalEmployees = employees.length;
    const avgExperience = employees.length > 0 ? 
        (employees.reduce((sum, emp) => sum + emp.experience, 0) / employees.length).toFixed(1) : 0;
    const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
    
    document.getElementById('totalEmployees').textContent = totalEmployees;
    document.getElementById('avgExperience').textContent = avgExperience;
    document.getElementById('totalSalary').textContent = `$${totalSalary.toLocaleString()}`;
}

// Render employees table
function renderEmployeesTable(employeesToShow) {
    const tbody = document.getElementById('employeesTableBody');
    tbody.innerHTML = '';
    
    employeesToShow.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${employee.id}</strong></td>
            <td>${employee.name}</td>
            <td><span class="designation-badge">${employee.designation}</span></td>
            <td>${employee.experience} years</td>
            <td>$${employee.salary.toLocaleString()}</td>
            <td>${employee.address}</td>
            <td class="employee-actions">
                <button class="action-btn edit-btn" onclick="editEmployee('${employee.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete-btn" onclick="deleteEmployee('${employee.id}')">
                    <i class="fas fa-trash"></i> Delete
               button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Generate unique employee ID
function generateEmployeeId() {
    const existingIds = employees.map(emp => emp.id);
    let newId;
    let counter = 1;
    
    do {
        newId = `EMP${counter.toString().padStart(3, '0')}`;
        counter++;
    } while (existingIds.includes(newId));
    
    return newId;
}

// Add employee functionality
addEmployeeBtn.addEventListener('click', function() {
    document.getElementById('modalTitle').textContent = 'Add New Employee';
    employeeForm.reset();
    
    // Auto-generate and set employee ID
    const generatedId = generateEmployeeId();
    document.getElementById('empId').value = generatedId;
    document.getElementById('empId').disabled = true; // Make it read-only
    
    employeeModal.style.display = 'flex';
});

// Close modal
closeModal.addEventListener('click', function() {
    employeeModal.style.display = 'none';
});

cancelBtn.addEventListener('click', function() {
    employeeModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === employeeModal) {
        employeeModal.style.display = 'none';
    }
});

// Handle employee form submission
employeeForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const employeeData = {
        id: document.getElementById('empId').value,
        name: document.getElementById('empName').value,
        designation: document.getElementById('empDesignation').value,
        experience: parseFloat(document.getElementById('empExperience').value),
        salary: parseInt(document.getElementById('empSalary').value),
        address: document.getElementById('empAddress').value
    };
    
    // Add new employee
    employees.push(employeeData);
    employeeModal.style.display = 'none';
    loadDashboard();
    showNotification('Employee added successfully!', 'success');
    
    // Reset form and re-enable ID field
    employeeForm.reset();
    document.getElementById('empId').disabled = false;
});

// Edit employee
function editEmployee(employeeId) {
    const employee = employees.find(emp => emp.id === employeeId);
    if (!employee) return;
    
    document.getElementById('modalTitle').textContent = 'Edit Employee';
    document.getElementById('empId').value = employee.id;
    document.getElementById('empId').disabled = true; // ID cannot be changed
    document.getElementById('empName').value = employee.name;
    document.getElementById('empDesignation').value = employee.designation;
    document.getElementById('empExperience').value = employee.experience;
    document.getElementById('empSalary').value = employee.salary;
    document.getElementById('empAddress').value = employee.address;
    
    employeeModal.style.display = 'flex';
    
    // Remove existing event listeners and add new one for editing
    const newForm = employeeForm.cloneNode(true);
    employeeForm.parentNode.replaceChild(newForm, employeeForm);
    
    // Get new references
    const newEmployeeForm = document.getElementById('employeeForm');
    const newCloseModal = document.querySelector('.close');
    const newCancelBtn = document.getElementById('cancelBtn');
    
    // Add event listeners to new form
    newCloseModal.addEventListener('click', function() {
        employeeModal.style.display = 'none';
    });
    
    newCancelBtn.addEventListener('click', function() {
        employeeModal.style.display = 'none';
    });
    
    // Handle edit form submission
    newEmployeeForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const updatedData = {
            id: document.getElementById('empId').value,
            name: document.getElementById('empName').value,
            designation: document.getElementById('empDesignation').value,
            experience: parseFloat(document.getElementById('empExperience').value),
            salary: parseInt(document.getElementById('empSalary').value),
            address: document.getElementById('empAddress').value
        };
        
        // Update employee data
        const employeeIndex = employees.findIndex(emp => emp.id === employeeId);
        if (employeeIndex !== -1) {
            employees[employeeIndex] = updatedData;
            loadDashboard();
            showNotification('Employee updated successfully!', 'success');
        }
        
        // Reset form and restore original event listeners
        newEmployeeForm.reset();
        location.reload(); // Simple way to restore original state
    });
}

// Delete employee
function deleteEmployee(employeeId) {
    if (confirm('Are you sure you want to delete this employee?')) {
        employees = employees.filter(emp => emp.id !== employeeId);
        loadDashboard();
        showNotification('Employee deleted successfully!', 'success');
    }
}

// Search functionality
searchInput.addEventListener('input', function() {
    filterEmployees();
});

designationFilter.addEventListener('change', function() {
    filterEmployees();
});

experienceFilter.addEventListener('change', function() {
    filterEmployees();
});

// Filter employees based on search and filters
function filterEmployees() {
    const searchTerm = searchInput.value.toLowerCase();
    const designationValue = designationFilter.value;
    const experienceValue = experienceFilter.value;
    
    let filteredEmployees = employees.filter(employee => {
        // Search filter
        const matchesSearch = employee.name.toLowerCase().includes(searchTerm) ||
                            employee.id.toLowerCase().includes(searchTerm) ||
                            employee.designation.toLowerCase().includes(searchTerm);
        
        // Designation filter
        const matchesDesignation = !designationValue || employee.designation === designationValue;
        
        // Experience filter
        let matchesExperience = true;
        if (experienceValue) {
            switch(experienceValue) {
                case '0-2':
                    matchesExperience = employee.experience >= 0 && employee.experience <= 2;
                    break;
                case '3-5':
                    matchesExperience = employee.experience >= 3 && employee.experience <= 5;
                    break;
                case '6-10':
                    matchesExperience = employee.experience >= 6 && employee.experience <= 10;
                    break;
                case '10+':
                    matchesExperience = employee.experience > 10;
                    break;
            }
        }
        
        return matchesSearch && matchesDesignation && matchesExperience;
    });
    
    renderEmployeesTable(filteredEmployees);
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    notification.innerHTML = message;
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Hide and remove notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add slideOut animation
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Add designation badge styles
const designationStyles = document.createElement('style');
designationStyles.textContent = `
    .designation-badge {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 5px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 500;
    }
`;
document.head.appendChild(designationStyles);



// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Focus on username field
    document.getElementById('username').focus();
    
    // Login with Enter key
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && document.getElementById('loginSection').style.display !== 'none') {
            document.getElementById('loginForm').dispatchEvent(new Event('submit'));
        }
    });
});
