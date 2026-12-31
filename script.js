const form = document.getElementById('signupForm');
const confirmation = document.getElementById('confirmation');
const confirmText = document.getElementById('confirmText');
const newFormBtn = document.getElementById('newFormBtn');

const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const togglePw = document.getElementById('togglePw');

const meterFill = document.getElementById('meterFill');
const meterLabel = document.getElementById('meterLabel');

const errors = {
  fullName: document.getElementById('fullNameError'),
  email: document.getElementById('emailError'),
  phone: document.getElementById('phoneError'),
  password: document.getElementById('passwordError'),
};

function setState(input, errorEl, message = '') {
  if (message) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    errorEl.textContent = message;
    return false;
  }
  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
  errorEl.textContent = '';
  return true;
}

function validateName() {
  const val = fullName.value.trim();
  if (!val) return setState(fullName, errors.fullName, 'Full name is required.');
  if (val.length < 3) return setState(fullName, errors.fullName, 'Enter at least 3 characters.');
  return setState(fullName, errors.fullName);
}

function validateEmail() {
  const val = email.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!val) return setState(email, errors.email, 'Email address is required.');
  if (!pattern.test(val)) return setState(email, errors.email, 'Please enter a valid email.');
  return setState(email, errors.email);
}

function validatePhone() {
  const cleaned = phone.value.replace(/[\s-]/g, '');
  const pattern = /^\+?\d{10,13}$/;
  if (!cleaned) return setState(phone, errors.phone, 'Phone number is required.');
  if (!pattern.test(cleaned)) return setState(phone, errors.phone, 'Use 10–13 digits only.');
  return setState(phone, errors.phone);
}

function updatePasswordMeter(val) {
  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const levels = [
    { width: '0%', color: 'transparent', text: 'Password strength: —' },
    { width: '25%', color: '#ef4444', text: 'Password strength: Weak' },
    { width: '50%', color: '#f59e0b', text: 'Password strength: Fair' },
    { width: '75%', color: '#06b6d4', text: 'Password strength: Good' },
    { width: '100%', color: '#22c55e', text: 'Password strength: Strong' },
  ];

  const level = val ? levels[score] : levels[0];
  meterFill.style.width = level.width;
  meterFill.style.backgroundColor = level.color;
  meterLabel.textContent = level.text;
  return score;
}

function validatePassword() {
  const val = password.value;
  const score = updatePasswordMeter(val);
  if (!val) return setState(password, errors.password, 'Password is required.');
  if (val.length < 8) return setState(password, errors.password, 'Must be at least 8 characters.');
  if (score < 3) return setState(password, errors.password, 'Add uppercase, a number, or a symbol.');
  return setState(password, errors.password);
}

// Show / Hide Password
togglePw.addEventListener('click', () => {
  const isHidden = password.type === 'password';
  password.type = isHidden ? 'text' : 'password';
  togglePw.textContent = isHidden ? 'Hide' : 'Show';
});

// Focus, Blur & Real-time Input Events
const validators = [
  [fullName, validateName],
  [email, validateEmail],
  [phone, validatePhone],
  [password, validatePassword],
];

validators.forEach(([input, fn]) => {
  input.addEventListener('focus', () => input.classList.add('is-focused'));
  input.addEventListener('blur', () => {
    input.classList.remove('is-focused');
    fn();
  });
  input.addEventListener('input', fn);
});

// Submit without page reload
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok =
    validateName() &
    validateEmail() &
    validatePhone() &
    validatePassword();

  if (ok) {
    confirmText.textContent = `Welcome, ${fullName.value.trim()}! Your details passed validation.`;
    form.hidden = true;
    confirmation.hidden = false;
  }
});

// Reset
newFormBtn.addEventListener('click', () => {
  form.reset();
  password.type = 'password';
  togglePw.textContent = 'Show';
  validators.forEach(([input]) => input.classList.remove('is-valid', 'is-invalid', 'is-focused'));
  Object.values(errors).forEach((el) => (el.textContent = ''));
  updatePasswordMeter('');
  form.hidden = false;
  confirmation.hidden = true;
});