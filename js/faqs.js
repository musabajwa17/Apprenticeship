// Toggle FAQ answers
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        const content = button.nextElementSibling;
        const icon = button.querySelector('svg');
        const isExpanded = button.getAttribute('aria-expanded') === 'true';

        // Toggle visibility of the answer
        content.classList.toggle('hidden');
        // Toggle icon rotation
        icon.classList.toggle('rotate-180');

        // Update aria-expanded attribute
        button.setAttribute('aria-expanded', !isExpanded);
    });
});