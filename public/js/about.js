// about.js - Frontend interactions
document.addEventListener('DOMContentLoaded', function() {
    // Form validation
    const contactForm = document.querySelector('form[action="/contact-developer"]');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const name = this.querySelector('#name').value.trim();
            const email = this.querySelector('#email').value.trim();
            const message = this.querySelector('#message').value.trim();
            
            if (!name || !email || !message) {
                e.preventDefault();
                alert('Please fill in all fields.');
                return false;
            }
            
            // Add loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Sending...';
            submitBtn.disabled = true;
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    
    
});


////////////////////////////////
// public/js/contact-form.js
// Or add this in a <script> tag at the end of your EJS file

// ====================
// EMAILJS CONFIGURATION
// ====================
// Replace these with your actual EmailJS credentials
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'UCArpK50AMWN8hVjB',       // Your EmailJS Public Key
    SERVICE_ID: 'service_jc26cuj',         // Your EmailJS Service ID
    TEMPLATE_ID: 'template_gdxownv',       // Your EmailJS Template ID
    RECIPIENT_EMAIL: 'mahendra201118@gmail.com'  // Your email address
};

// ====================
// DOM ELEMENTS
// ====================
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const submitText = submitBtn.querySelector('.submit-text');
const loadingSpinner = submitBtn.querySelector('.loading-spinner');
const successMessage = document.getElementById('success-message');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');
const charCount = document.getElementById('char-count');
const sendAnotherBtn = document.getElementById('send-another');
const tryAgainBtn = document.getElementById('try-again');
const messageField = document.getElementById('message');

// ====================
// EMAILJS INITIALIZATION
// ====================
function initializeEmailJS() {
    // Load EmailJS from CDN if not already loaded
    if (typeof emailjs === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
        script.onload = () => {
            emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
            
        };
        document.head.appendChild(script);
    } else {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        
    }
}

// ====================
// FORM VALIDATION
// ====================
function validateForm() {
    let isValid = true;
    
    // Clear previous error states
    document.querySelectorAll('.form-control').forEach(field => {
        field.classList.remove('is-invalid', 'shake');
    });
    
    // Validate Name
    const name = document.getElementById('name').value.trim();
    if (name.length < 2) {
        showError('name', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate Email
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate Subject
    const subject = document.getElementById('subject').value.trim();
    if (subject.length < 3) {
        showError('subject', 'Subject must be at least 3 characters');
        isValid = false;
    }
    
    // Validate Message
    const message = messageField.value.trim();
    if (message.length < 10) {
        showError('message', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    field.classList.add('is-invalid', 'shake');
    errorElement.textContent = message;
    
    // Remove shake animation after it completes
    setTimeout(() => {
        field.classList.remove('shake');
    }, 500);
}

// ====================
// UI HELPER FUNCTIONS
// ====================
function showLoading() {
    submitBtn.disabled = true;
    submitText.classList.add('d-none');
    loadingSpinner.classList.remove('d-none');
}

function hideLoading() {
    submitBtn.disabled = false;
    submitText.classList.remove('d-none');
    loadingSpinner.classList.add('d-none');
}

function showSuccessMessage() {
    successMessage.classList.remove('d-none');
    contactForm.classList.add('d-none');
    errorMessage.classList.add('d-none');
}

function showErrorMessage(message) {
    errorMessage.classList.remove('d-none');
    errorText.textContent = message;
    contactForm.classList.add('d-none');
    successMessage.classList.add('d-none');
}

function resetForm() {
    contactForm.reset();
    charCount.textContent = '0';
    document.querySelectorAll('.form-control').forEach(field => {
        field.classList.remove('is-invalid');
    });
    contactForm.classList.remove('d-none');
    successMessage.classList.add('d-none');
    errorMessage.classList.add('d-none');
}


async function sendEmail(formData) {
    try {
        const templateParams = {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            to_email: EMAILJS_CONFIG.RECIPIENT_EMAIL,
            reply_to: formData.email,
            date: new Date().toLocaleString('en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                timeZoneName: 'short'
            }),
            website: 'Wanderlust Travel Platform'
        };
        
        
        
        const response = await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_ID,
            templateParams
        );
        
        
        return { success: true, data: response };
        
    } catch (error) {
        c
        
        // User-friendly error messages
        let userMessage = 'Failed to send message. Please try again.';
        
        if (error.status === 0) {
            userMessage = 'Network error. Please check your internet connection.';
        } else if (error.status === 400) {
            userMessage = 'Invalid request. Please check the form data.';
        } else if (error.text) {
            try {
                const errorData = JSON.parse(error.text);
                userMessage = errorData.message || userMessage;
            } catch {
                userMessage = error.text;
            }
        }
        
        return { success: false, error: userMessage };
    }
}

// ====================
// EVENT LISTENERS
// ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize EmailJS
    initializeEmailJS();
    
    // Character counter for message field
    messageField.addEventListener('input', function() {
        const length = this.value.length;
        charCount.textContent = length;
        
        // Change color when approaching limit
        if (length > 450) {
            charCount.style.color = '#ef4444';
        } else if (length > 400) {
            charCount.style.color = '#f59e0b';
        } else {
            charCount.style.color = '#3b82f6';
        }
    });
    
    // Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            
            
            
            
           
            
            // Collect form data
            const formData = {
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                subject: document.getElementById('subject').value.trim(),
                message: messageField.value.trim()
            };
            
            // Show loading state
            showLoading();
            
            // Send email
            const result = await sendEmail(formData);
            
            // Hide loading state
            hideLoading();
            
            if (result.success) {
                
                showSuccessMessage();
                
                // Optional: Add confetti effect
                createConfetti();
            } else {
                
                showErrorMessage(result.error);
            }
        });
    }
    
    // Send another message button
    if (sendAnotherBtn) {
        sendAnotherBtn.addEventListener('click', resetForm);
    }
    
    // Try again button
    if (tryAgainBtn) {
        tryAgainBtn.addEventListener('click', resetForm);
    }
    
    // Clear validation errors on input
    document.querySelectorAll('#contact-form input, #contact-form textarea').forEach(input => {
        input.addEventListener('input', function() {
            this.classList.remove('is-invalid');
        });
    });
});

// ====================
// BONUS: CONFETTI EFFECT
// ====================
function createConfetti() {
    const confettiCount = 100;
    const container = document.querySelector('.contact-section');
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: ${['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'][Math.floor(Math.random() * 4)]};
            border-radius: 50%;
            top: 50%;
            left: ${Math.random() * 100}%;
            pointer-events: none;
            z-index: 1000;
        `;
        
        container.appendChild(confetti);
        
        // Animate confetti
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${Math.random() * 300 + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 1000 + 1000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}

