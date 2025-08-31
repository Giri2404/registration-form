const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submitBtn');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

const successPopup = document.getElementById('successPopup');
const closePopup = document.getElementById('closePopup');

function validateName() {
  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Name cannot be empty.';
    return false;
  }
  nameError.textContent = '';
  return true;
}

function validateEmail() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    emailError.textContent = 'Invalid email format.';
    return false;
  }
  emailError.textContent = '';
  return true;
}

function validatePassword() {
  if (passwordInput.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    return false;
  }
  passwordError.textContent = '';
  return true;
}

function checkFormValidity() {
  const isValid =
    validateName() && validateEmail() && validatePassword();
  submitBtn.disabled = !isValid;
  return isValid;
}

[nameInput, emailInput, passwordInput].forEach(input => {
  input.addEventListener('input', checkFormValidity);
});

form.addEventListener('submit', function(e) {
  e.preventDefault();
  if (checkFormValidity()) {
    successPopup.style.display = 'block';
    form.reset();
    checkFormValidity();
  }
});

closePopup.onclick = function() {
  successPopup.style.display = 'none';
};

window.onclick = function(event) {
  if (event.target === successPopup) {
    successPopup.style.display = 'none';
  }
};

checkFormValidity();
