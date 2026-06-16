/* ==========================================================================
   AHUJA INFRACORE — forms.js
   ========================================================================== */

window.AhujaApp = window.AhujaApp || {};

window.AhujaApp.initForms = () => {
  'use strict';

  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Elements
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.innerHTML : 'Send Enquiry';

    // Simple Form Validation
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    
    let isValid = true;
    
    if (name && name.value.trim() === '') {
      setError(name, 'Name is required');
      isValid = false;
    } else if (name) {
      clearError(name);
    }

    if (email && email.value.trim() === '') {
      setError(email, 'Email is required');
      isValid = false;
    } else if (email && !validateEmail(email.value)) {
      setError(email, 'Please enter a valid email address');
      isValid = false;
    } else if (email) {
      clearError(email);
    }

    if (!isValid) return;

    // Simulate Form Submission
    if (submitBtn) {
      submitBtn.innerHTML = '<span class="flex-center" style="gap:8px;">Sending... <div class="spinner"></div></span>';
      submitBtn.disabled = true;
    }

    setTimeout(() => {
      // Success State
      if (submitBtn) {
        submitBtn.innerHTML = '✓ Enquiry Submitted Successfully!';
        submitBtn.style.background = 'linear-gradient(135deg, #1d9d4f 0%, #15733a 100%)';
        submitBtn.style.color = '#ffffff';
      }

      setTimeout(() => {
        // Reset Form
        contactForm.reset();
        if (submitBtn) {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          submitBtn.style.background = '';
          submitBtn.style.color = '';
        }
      }, 3500);

    }, 1500);
  });

  // Helper error functions
  const setError = (inputEl, message) => {
    const parent = inputEl.parentElement;
    parent.classList.add('error');
    let errorEl = parent.querySelector('.error-message');
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.className = 'error-message';
      errorEl.style.fontSize = '0.75rem';
      errorEl.style.color = '#ff4a4a';
      errorEl.style.marginTop = '4px';
      errorEl.style.display = 'block';
      parent.appendChild(errorEl);
    }
    errorEl.textContent = message;
    inputEl.style.borderColor = '#ff4a4a';
  };

  const clearError = (inputEl) => {
    const parent = inputEl.parentElement;
    parent.classList.remove('error');
    const errorEl = parent.querySelector('.error-message');
    if (errorEl) {
      parent.removeChild(errorEl);
    }
    inputEl.style.borderColor = '';
  };

  const validateEmail = (emailVal) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(emailVal);
  };
  
  // Dynamic spinner style inject
  const style = document.createElement('style');
  style.textContent = `
    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255,255,255,0.3);
      border-radius: 50%;
      border-top-color: #fff;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
};
