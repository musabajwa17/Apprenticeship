 // Form validation and submission
 const form = document.querySelector('form');
 const successMessage = document.createElement('p');
 successMessage.classList.add('text-green-500', 'font-semibold', 'mt-4');
 successMessage.textContent = "Your message has been sent successfully! We will get back to you soon.";

 form.addEventListener('submit', function (event) {
     event.preventDefault(); // Prevent form from reloading the page

     // Get form data
     const name = document.getElementById('name').value;
     const email = document.getElementById('email').value;
     const message = document.getElementById('message').value;

     // Validate fields (simple check for empty values)
     if (name === "" || email === "" || message === "") {
         alert('All fields are required!');
         return;
     }

     // Here, you can handle actual form submission (e.g., sending data to a server).
     // For now, we'll just show a success message.

     // Add the success message to the page
     form.appendChild(successMessage);

     // Reset the form after submission
     form.reset();
 });