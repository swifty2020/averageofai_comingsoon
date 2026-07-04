document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('notifyForm');
    const emailInput = document.getElementById('emailInput');
    const statusMsg = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); 
        
        submitBtn.disabled = true;
        submitBtn.textContent = '...';
        
        statusMsg.classList.add('hidden');

        const formData = new FormData(form);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            if (response.status === 200) {
                // Hides the input form
                form.classList.add('hidden');

                // Renders clean semantic markup without broken light gray inline styling
                statusMsg.innerHTML = `
                    <p class="success-heading">SUBSCRIPTION CONFIRMED</p>
                    <p class="success-body">You will be notified the moment the platform goes live.</p>
                `;
                statusMsg.classList.remove('hidden');

                /* 
                   10-SECOND AUTO-HIDE TIMER
                   Waits 10 seconds, hides the success card, resets the button, 
                   and brings the fresh input form back into frame.
                */
                setTimeout(() => {
                    statusMsg.classList.add('hidden');
                    statusMsg.innerHTML = '';
                    
                    // Reset the form layout cleanly for future interactions
                    form.reset();
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'NOTIFY ME';
                    form.classList.remove('hidden');
                }, 5000);

            } else {
                throw new Error();
            }

        } catch (error) {
            statusMsg.innerHTML = `<p class="error-text">ERROR. PLEASE RETRY.</p>`;
            statusMsg.classList.remove('hidden');
            submitBtn.disabled = false;
            submitBtn.textContent = 'NOTIFY ME';
        }
    });
});