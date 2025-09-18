const togglePassword = document.getElementById('togglePassword');
const passwordField = document.getElementById('password');
const togglePasswordIcon = document.getElementById('togglePasswordIcon');

togglePassword.addEventListener('click', function() {
    // Toggle password visibility
    if (passwordField.type === "password") {
        passwordField.type = "text";
        togglePasswordIcon.setAttribute("stroke", "green"); // Change icon color when visible
    } else {
        passwordField.type = "password";
        togglePasswordIcon.setAttribute("stroke", "currentColor"); // Reset icon color
    }
});