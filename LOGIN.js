const scriptURL = "https://script.google.com/macros/s/AKfycbxkVg59cKLzN21fU_BktKZ3P-_Lfd5U3f30CoXZVSP1bOt-V3rEZCdViwG0iteTmlkIJA/exec";

const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const forgotForm = document.getElementById('forgotForm');

const loginMsg = document.getElementById('login-msg');
const registerMsg = document.getElementById('register-msg');
const forgotMsg = document.getElementById('forgot-msg');

let currentOTP = "";
let currentEmail = "";
let currentName = "";
let currentPassword = "";

/* --------------------- FORM SWITCH WITH FOLDING ANIMATION --------------------- */
function showForm(formId) {
  const currentForm = document.querySelector('.form-box.active');
  const nextForm = document.getElementById(formId);

  if (currentForm === nextForm) return;

  // Start closing animation
  currentForm.classList.add('closing');

  currentForm.addEventListener('animationend', function handleClose() {
    currentForm.classList.remove('active', 'closing');
    currentForm.style.display = 'none';
    currentForm.removeEventListener('animationend', handleClose);

    // Open next form with vertical unfold
    nextForm.style.display = 'block';
    nextForm.classList.add('opening', 'active');

    nextForm.addEventListener('animationend', function handleOpen() {
      nextForm.classList.remove('opening');
      nextForm.removeEventListener('animationend', handleOpen);
    });
  });

  // Clear messages
  loginMsg.textContent = '';
  registerMsg.textContent = '';
  forgotMsg.textContent = '';
}

// SHOW FORGOT PASSWORD FORM
function showForgotPassword() {
  showForm('forgot-form');
}

/* --------------------- TOGGLE PASSWORD WITH FADE & ICON POP --------------------- */
function togglePassword(fieldId, spanIcon) {
  const input = document.getElementById(fieldId);
  const icon = spanIcon.querySelector('i');

  // Add temporary pop class
  spanIcon.classList.add('clicked');
  setTimeout(() => spanIcon.classList.remove('clicked'), 200);

  // Fade out text
  input.style.transition = "color 0.15s ease-in-out";
  input.style.color = "transparent";

  setTimeout(() => {
    // Toggle input type
    if (input.type === "password") {
      input.type = "text";
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    } else {
      input.type = "password";
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    }

    // Fade text back in
    input.style.color = "#333";
  }, 150);
}


/* --------------------- SHOW MESSAGE --------------------- */
function showMessage(text, type, form = 'login') {
  const msgDiv = form === 'login' ? loginMsg : form === 'register' ? registerMsg : forgotMsg;
  msgDiv.textContent = text;
  msgDiv.className = 'msg ' + type;
}

/* --------------------- REGISTER --------------------- */
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  currentName = registerForm.name.value.trim();
  currentEmail = registerForm.email.value.trim();
  currentPassword = registerForm.password.value.trim();

  if (!currentName || !currentEmail || !currentPassword) {
    showMessage("⚠️ All fields required.", "error", 'register');
    return;
  }

  currentOTP = Math.floor(100000 + Math.random() * 900000).toString();
  showMessage("🔄 Sending OTP...", "loading", 'register');

  const formData = new FormData();
  formData.append('action', 'sendOTP');
  formData.append('email', currentEmail);
  formData.append('otp', currentOTP);

  try {
    const res = await fetch(scriptURL, { method: 'POST', body: formData });
    const data = await res.json();
    if (data.result === "success") {
      showMessage(`✅ OTP sent to ${currentEmail}`, "success", 'register');
      document.getElementById('otp-section').style.display = "block";
    } else {
      showMessage("⚠️ " + data.message, "error", 'register');
      document.getElementById('otp-section').style.display = "block";
    }
  } catch (err) {
    showMessage("❌ Could not send OTP.", "error", 'register');
    document.getElementById('otp-section').style.display = "block";
    console.error(err);
  }
});

// VERIFY OTP
function verifyOTP() {
  const inputOTP = document.getElementById('otpInput').value.trim();
  if (inputOTP === currentOTP) {
    saveVerifiedUser();
  } else {
    showMessage("❌ Incorrect OTP.", "error", 'register');
  }
}

// SAVE VERIFIED USER
async function saveVerifiedUser() {
  const formData = new FormData();
  formData.append('action', 'registerVerified');
  formData.append('name', currentName);
  formData.append('email', currentEmail);
  formData.append('password', currentPassword);

  try {
    const res = await fetch(scriptURL, { method: 'POST', body: formData });
    const data = await res.json();
    if (data.result === "success") {
      showMessage("✅ Registration complete!", "success", 'register');
      registerForm.reset();
      document.getElementById('otp-section').style.display = "none";
      setTimeout(() => showForm('login-form'), 1500);
    } else {
      showMessage("⚠️ " + data.message, "error", 'register');
    }
  } catch (err) {
    showMessage("❌ Could not save registration.", "error", 'register');
    console.error(err);
  }
}

/* --------------------- LOGIN --------------------- */
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showMessage("🔎 Verifying credentials...", "loading", 'login');

  const formData = new FormData();
  formData.append('action', 'login');
  formData.append('email', loginForm.email.value.trim());
  formData.append('password', loginForm.password.value.trim());

  try {
    const res = await fetch(scriptURL, { method: 'POST', body: formData });
    const data = await res.json();
    if (data.result === "success") {
      if (!data.isVerified) {
        showMessage("⚠️ Please verify your email first.", "error", 'login');
      } else {
        showMessage(`✅ Welcome back, ${data.name}! Redirecting...`, "success", 'login');
        localStorage.setItem('userName', data.name);
        setTimeout(() => window.location.href = 'Website/MAIN.html', 1200);
      }
    } else {
      showMessage("⚠️ " + data.message, "error", 'login');
    }
  } catch (err) {
    showMessage("❌ Could not connect to server.", "error", 'login');
    console.error(err);
  }
});

/* --------------------- FORGOT PASSWORD --------------------- */
forgotForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('forgotEmail').value.trim();

  if (!email) {
    showMessage("⚠️ Please enter your email.", "error", 'forgot');
    return;
  }

  showMessage("🔄 Sending reset link...", "loading", 'forgot');

  const formData = new FormData();
  formData.append('action', 'forgotPassword');
  formData.append('email', email);

  try {
    const res = await fetch(scriptURL, { method: 'POST', body: formData });
    const data = await res.json();
    if (data.result === "success") {
      showMessage(`✅ Reset link sent to ${email}. Check your inbox.`, "success", 'forgot');
      forgotForm.reset();
    } else {
      showMessage("⚠️ " + data.message, "error", 'forgot');
    }
  } catch (err) {
    showMessage("❌ Could not send reset link.", "error", 'forgot');
    console.error(err);
  }
});
