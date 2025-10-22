const form = document.getElementById('loginForm');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Demo validation (replace with backend later)
  if(username === "admin" && password === "1234") {
    alert("Login successful! Welcome to ChotaSuraksha.");
    window.location.href = "dashboard.html"; // Redirect to dashboard
  } else {
    alert("Invalid credentials. Please try again.");
  }
});