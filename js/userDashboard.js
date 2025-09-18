// Mobile menu toggle
document.querySelector('.mobile-menu-button').addEventListener('click', function() {
    document.querySelector('.sidebar').classList.add('active');
    document.querySelector('.overlay').classList.add('active');
});

document.querySelector('.close-sidebar').addEventListener('click', function() {
    document.querySelector('.sidebar').classList.remove('active');
    document.querySelector('.overlay').classList.remove('active');
});

document.querySelector('.overlay').addEventListener('click', function() {
    document.querySelector('.sidebar').classList.remove('active');
    this.classList.remove('active');
});
// Toggle visibility of the filter dropdown menu when the filter button is clicked
document.getElementById('filter-button').addEventListener('click', () => {
    const filterDropdown = document.getElementById('filter-dropdown');
    filterDropdown.classList.toggle('hidden');  // Toggle visibility
});

// Toggle visibility of the additional filters when the "See More" button is clicked
document.getElementById('see-more-button').addEventListener('click', () => {
    const additionalFilters = document.getElementById('additional-filters');
    additionalFilters.classList.toggle('hidden');
});

// Apply Filters functionality (optional)
document.getElementById('apply-filters').addEventListener('click', () => {
    const location = document.getElementById('location').value;
    const salary = document.getElementById('salary').value;
    const status = document.querySelector('input[name="status"]:checked')?.value;

    console.log('Filters Applied:', { location, salary, status });
});

// JavaScript to add active class to clicked link
document.querySelectorAll('nav a').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
        this.classList.add('active');
    });
});

// Function to handle Researching Firm Dropdown for multiple rows
document.addEventListener('click', function(event) {
    if (event.target.matches('.status-label')) {
        const statusLabel = event.target;
        const statusDropdownMenu = statusLabel.nextElementSibling;
        statusDropdownMenu.classList.toggle('hidden');
        event.stopPropagation();  // Prevent click from propagating to the document
    } else if (!event.target.closest('.status-dropdown-container')) {
        // Close dropdown if clicked outside of the dropdown
        document.querySelectorAll('.status-dropdown').forEach(dropdown => {
            dropdown.classList.add('hidden');
        });
    }
});

// Update the status label text (function to be called when an option is selected)
function updateStatus(status, element) {
    const statusLabel = element.closest('td').querySelector('.status-label');
    statusLabel.textContent = status;
    element.closest('.status-dropdown').classList.add('hidden');  // Hide dropdown after selecting
}

// Function to handle the More Options dropdown for multiple rows
document.addEventListener('click', function(event) {
    if (event.target.matches('.more-options-btn')) {
        const moreOptionsBtn = event.target;
        const moreOptionsDropdownMenu = moreOptionsBtn.closest('td').querySelector('.more-options-dropdown');
        moreOptionsDropdownMenu.classList.toggle('hidden');
        event.stopPropagation();  // Prevent click event from propagating
    } else if (!event.target.closest('.more-options-dropdown-container')) {
        // Close the More Options dropdown if clicked outside
        document.querySelectorAll('.more-options-dropdown').forEach(dropdown => {
            dropdown.classList.add('hidden');
        });
    }
});

// Edit functionality for the More Options dropdown
function editItem(event) {
    event.preventDefault(); // Prevent the link's default action
    alert('Edit item clicked!');
    // Implement the actual edit functionality here
    event.target.closest('.more-options-dropdown').classList.add('hidden'); // Hide the dropdown after selection
}

// Delete functionality for the More Options dropdown
function deleteItem(event) {
    event.preventDefault(); // Prevent the link's default action
    alert('Delete item clicked!');
    // Implement the actual delete functionality here
    event.target.closest('.more-options-dropdown').classList.add('hidden'); // Hide the dropdown after selection
}
/////////////////add apprenticeship model js
const button = document.getElementById("add-apprenticeship-button");

button.addEventListener("click", async function (e) {
  e.preventDefault(); // <-- IMPORTANT: ye page reload hone se rokega

  const response = await fetch("apprenticeshipModel.html"); // modal.html se content lao
  const modalHTML = await response.text(); // text me convert karo
  document.getElementById("modal-container").innerHTML = modalHTML; // inject karo

  const modal = document.getElementById("apprenticeship-modal");
  modal.classList.remove("hidden"); // modal visible karo
});

function closeModal() {
  const modal = document.getElementById("apprenticeship-modal");
  modal.classList.add("hidden"); // modal hide karo jab close click ho
}
