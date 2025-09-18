document.getElementById('apprenticeshipForm').addEventListener('submit', function (e) {
    e.preventDefault(); // prevent form from submitting normally

    // Basic validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const contact = document.getElementById('contact').value.trim();
    const age = document.getElementById('age').value.trim();
    const motivation = document.getElementById('motivation').value.trim();

    if (!name || !email || !contact || !age || !motivation) {
      alert('Please fill in all required fields.');
      return;
    }

    // You can replace this with EmailJS or Formspree logic later
    alert('✅ Form submitted successfully! Thank you.');
    // Optionally, reset the form
    this.reset();
  });