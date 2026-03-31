// Global variable to hold the fetched data
let studentData = [];

// Reference to DOM elements
const tableContainer = document.getElementById('tableContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Fetch data from the provided gist link
fetch('https://gist.githubusercontent.com/harsh3195/b441881e0020817b84e34d27ba448418/raw/c4fde6f42310987a54ae1bc3d9b8bfbafac15617/demo-json-data.json')
    .then(response => response.json())
    .then(data => {
        studentData = data;
        renderMainTable(studentData); // Render the table once data is successfully loaded
    })
    .catch(error => console.error('Error fetching student data:', error));

// --- RENDERING LOGIC ---

// Helper function to create HTML for a single table
function generateTableHTML(data) {
    if (data.length === 0) return "<p style='text-align: center; padding: 20px;'>No students found.</p>";

    let tableHTML = `
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Gender</th>
                    <th>Class</th>
                    <th>Marks</th>
                    <th>Passing</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>
    `;

    data.forEach(student => {
        // Handle full name and passing text per requirements
        const fullName = `${student.first_name} ${student.last_name}`;
        const passStatus = student.passing ? "Passing" : "Failed";
        
        tableHTML += `
            <tr>
                <td>${student.id}</td>
                <td>
                    <div class="name-cell">
                        <img src="${student.img_src || 'https://via.placeholder.com/30'}" alt="Profile" class="profile-img">
                        <span>${fullName}</span>
                    </div>
                </td>
                <td>${student.gender}</td>
                <td>${student.class}</td>
                <td>${student.marks}</td>
                <td>${passStatus}</td>
                <td>${student.email}</td>
            </tr>
        `;
    });

    tableHTML += `</tbody></table>`;
    return tableHTML;
}

// Render a single combined table into the container
function renderMainTable(data) {
    tableContainer.innerHTML = generateTableHTML(data);
}

// --- SEARCH FUNCTIONALITY ---

function handleSearch() {
    const query = searchInput.value.toLowerCase();
    const filteredData = studentData.filter(student => {
        const firstName = student.first_name.toLowerCase();
        const lastName = student.last_name.toLowerCase();
        const email = student.email.toLowerCase();
        
        // Case insensitive match for first name, last name, or email
        return firstName.includes(query) || lastName.includes(query) || email.includes(query);
    });
    renderMainTable(filteredData);
}


searchInput.addEventListener('input', handleSearch);
searchBtn.addEventListener('click', handleSearch);

document.getElementById('sortAZ').addEventListener('click', () => {
    const sorted = [...studentData].sort((a, b) => {
        const nameA = `${a.first_name} ${a.last_name}`.toLowerCase();
        const nameB = `${b.first_name} ${b.last_name}`.toLowerCase();
        return nameA.localeCompare(nameB);
    });
    renderMainTable(sorted);
});

// Sort Z->A (Descending order of full name)
document.getElementById('sortZA').addEventListener('click', () => {
    const sorted = [...studentData].sort((a, b) => {
        const nameA = `${a.first_name} ${a.last_name}`.toLowerCase();
        const nameB = `${b.first_name} ${b.last_name}`.toLowerCase();
        return nameB.localeCompare(nameA); // Reverse comparison
    });
    renderMainTable(sorted);
});

// Sort by Marks (Ascending order)
document.getElementById('sortMarks').addEventListener('click', () => {
    const sorted = [...studentData].sort((a, b) => a.marks - b.marks);
    renderMainTable(sorted);
});

// Sort by Passing (Show only passing students)
document.getElementById('sortPassing').addEventListener('click', () => {
    const filtered = studentData.filter(student => student.passing === true);
    renderMainTable(filtered);
});

// Sort by Class (Ascending order)
document.getElementById('sortClass').addEventListener('click', () => {
    const sorted = [...studentData].sort((a, b) => a.class - b.class);
    renderMainTable(sorted);
});

// Sort by Gender (Two Tables: Female then Male)
document.getElementById('sortGender').addEventListener('click', () => {
    const females = studentData.filter(student => student.gender.toLowerCase() === 'female');
    const males = studentData.filter(student => student.gender.toLowerCase() === 'male');

    // Clear main container and inject two distinct tables
    tableContainer.innerHTML = `
        <h2 class="gender-heading">Female Students</h2>
        ${generateTableHTML(females)}
        
        <br>
        
        <h2 class="gender-heading">Male Students</h2>
        ${generateTableHTML(males)}
    `;
});