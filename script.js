document.getElementById('waitlistForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
        email: document.getElementById('email').value,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        phone: document.getElementById('phone').value,
        country: document.getElementById('country').value,
        city: document.getElementById('city').value,
        timestamp: new Date().toISOString()
    };

    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Joining...';

    try {
        // Send data to Google Apps Script
        const response = await fetch('YOUR_GOOGLE_APPS_SCRIPT_URL', {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(formData)
        });

        // Show success message
        document.getElementById('successMessage').classList.remove('hidden');
        document.getElementById('errorMessage').classList.add('hidden');
        document.getElementById('waitlistForm').reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('successMessage').classList.add('hidden');
        }, 5000);

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('errorMessage').classList.remove('hidden');
        document.getElementById('errorText').textContent = 'An error occurred. Please try again.';
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Join the Waitlist';
    }
});