document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Please enter both username and password.");
    return;
  }

  const storedPassword = localStorage.getItem("user_" + username);

  if (storedPassword) {
    // Login flow
    if (storedPassword === password) {
      localStorage.setItem("loggedInUser", username);
      window.location.href = "home.html";
    } else {
      alert("Incorrect password. Try again.");
    }
  } else {
    // Create account flow
    localStorage.setItem("user_" + username, password);
    localStorage.setItem("loggedInUser", username);
    alert("Account created successfully!");
    window.location.href = "home.html";
  }
});