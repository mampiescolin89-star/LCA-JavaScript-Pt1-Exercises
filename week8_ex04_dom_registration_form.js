// Get form and input elements
const registrationForm = document.getElementById('registrationForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const formMessage = document.getElementById('formMessage');

// Get error message elements
const usernameError = document.getElementById('usernameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

// Listen for form submission
registrationForm.addEventListener('submit', function(event) {
    // Prevent default form submission behavior
    event.preventDefault();

    // Clear all previous error messages
    clearAllErrors();

    // Perform validation
    let isValid = true;

    // Validate username - cannot be empty
    if (usernameInput.value.trim() === '') {
        displayError(usernameInput, usernameError, 'Username cannot be empty');
        isValid = false;
    }

    // Validate email - cannot be empty and must contain "@"
    if (emailInput.value.trim() === '') {
        displayError(emailInput, emailError, 'Email cannot be empty');
        isValid = false;
    } else if (!emailInput.value.includes('@')) {
        displayError(emailInput, emailError, 'Email must contain an "@" symbol');
        isValid = false;
    }

    // Validate password - cannot be empty and must be at least 6 characters
    if (passwordInput.value.trim() === '') {
        displayError(passwordInput, passwordError, 'Password cannot be empty');
        isValid = false;
    } else if (passwordInput.value.length < 6) {
        displayError(passwordInput, passwordError, 'Password must be at least 6 characters long');
        isValid = false;
    }

    // Validate confirm password - cannot be empty and must match password
    if (confirmPasswordInput.value.trim() === '') {
        displayError(confirmPasswordInput, confirmPasswordError, 'Confirm Password cannot be empty');
        isValid = false;
    } else if (confirmPasswordInput.value !== passwordInput.value) {
        displayError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match');
        isValid = false;
    }

    // If all validations pass
    if (isValid) {
        // Clear all error messages and reset border colors
        clearAllErrors();

        // Display success message
        formMessage.classList.add('success');
        formMessage.textContent = 'Registration successful!';

        // Log collected form data to console
        console.log('Registration Data:');
        console.log('Username:', usernameInput.value);
        console.log('Email:', emailInput.value);

        // Optional: Reset the form
        registrationForm.reset();
        
        // Hide success message after 3 seconds
        setTimeout(() => {
            formMessage.classList.remove('success');
            formMessage.textContent = '';
        }, 3000);
    }
});

/**
 * Helper function to display error message and style input
 * @param {HTMLElement} inputElement - The input field
 * @param {HTMLElement} errorElement - The error message container
 * @param {string} message - The error message to display
 */
function displayError(inputElement, errorElement, message) {
    inputElement.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

/**
 * Helper function to clear all errors and reset input styles
 */
function clearAllErrors() {
    // Clear username errors
    usernameInput.classList.remove('error');
    usernameError.textContent = '';
    usernameError.classList.remove('show');

    // Clear email errors
    emailInput.classList.remove('error');
    emailError.textContent = '';
    emailError.classList.remove('show');

    // Clear password errors
    passwordInput.classList.remove('error');
    passwordError.textContent = '';
    passwordError.classList.remove('show');

    // Clear confirm password errors
    confirmPasswordInput.classList.remove('error');
    confirmPasswordError.textContent = '';
    confirmPasswordError.classList.remove('show');

    // Clear form message
    formMessage.classList.remove('success');
    formMessage.textContent = '';
}
