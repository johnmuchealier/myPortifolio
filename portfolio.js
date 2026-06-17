// Dynamic UI Interactivity Configuration
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Clean client-side interaction handling
            const emailInput = contactForm.querySelector('input[type="email"]').value;
            
            if (!emailInput.includes('@')) {
                e.preventDefault();
                alert('Please enter a valid business email address.');
            }
        });
    }
});