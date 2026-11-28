// Mobile Navigation Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a navigation link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Contact Form Submission Feedback
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        const senderName = document.getElementById("name").value.trim();

        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;
        if (formStatus) formStatus.textContent = "";

        try {
            const formData = new FormData(contactForm);
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                if (formStatus) {
                    formStatus.textContent = `Thanks, ${senderName}! Your message has been sent.`;
                }
                contactForm.reset();
            } else {
                if (formStatus) {
                    formStatus.textContent = "Something went wrong. Please try again.";
                }
            }
        } catch (error) {
            if (formStatus) {
                formStatus.textContent = "Network error. Please check your connection and try again.";
            }
        } finally {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}