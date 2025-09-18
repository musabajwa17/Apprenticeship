document.addEventListener('DOMContentLoaded', () => {
    const firstNameInput = document.getElementById('firstName');
    const lastNameInput = document.getElementById('lastName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const registerButton = document.getElementById('registerButton');
    const loginLink = document.getElementById('loginLink');
    const passwordToggle = document.getElementById('passwordToggle');

    // Function to check the state of the fields and toggle the register button
    function checkFields() {
        // Check if all fields are filled
        if (firstNameInput.value && lastNameInput.value && emailInput.value && phoneInput.value && passwordInput.value) {
            registerButton.classList.remove('opacity-50', 'cursor-not-allowed');
            registerButton.classList.add('bg-yellow-500', 'hover:bg-yellow-600', 'cursor-pointer');
            registerButton.disabled = false;
        } else {
            registerButton.classList.add('opacity-50', 'cursor-not-allowed');
            registerButton.classList.remove('bg-yellow-500', 'hover:bg-yellow-600', 'cursor-pointer');
            registerButton.disabled = true;
        }

        // Fade the login link if fields are incomplete
        if (firstNameInput.value && lastNameInput.value && emailInput.value && phoneInput.value && passwordInput.value) {
            loginLink.classList.remove('opacity-50');
        } else {
            loginLink.classList.add('opacity-50');
        }
    }

    // Function to toggle password visibility
    passwordToggle.addEventListener('click', () => {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
        } else {
            passwordInput.type = 'password';
        }
    });

    // Event listeners for input fields
    firstNameInput.addEventListener('input', checkFields);
    lastNameInput.addEventListener('input', checkFields);
    emailInput.addEventListener('input', checkFields);
    phoneInput.addEventListener('input', checkFields);
    passwordInput.addEventListener('input', checkFields);

    // Initialize the button state
    checkFields();
});
