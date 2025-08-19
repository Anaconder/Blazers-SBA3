
// 1. Modify style/classes dynamically
const loginButton = document.getElementById("Login");
loginButton.addEventListener("mouseover", () => {
  loginButton.style.backgroundColor = "#ff6600"; 
});
loginButton.addEventListener("mouseout", () => {
  loginButton.style.backgroundColor = "#0854a1"; 
});

//  Modify attribute dynamically
const emailInput = document.getElementById("Email");
emailInput.addEventListener("focus", () => {
  emailInput.setAttribute("placeholder", "Enter a valid email...");
});
emailInput.addEventListener("blur", () => {
  emailInput.setAttribute("placeholder", "example@123.com");
});

//Two different event listeners
const form = document.getElementById("lform");
form.addEventListener("submit", (e) => {
  e.preventDefault(); // prevent default for validation
  validateForm();
});

const rememberCheckbox = document.getElementById("checkbox");
rememberCheckbox.addEventListener("change", () => {
  alert(
    rememberCheckbox.checked
      ? "We’ll remember you next time!"
      : "You’ll need to log in again next time."
  );
});

// Use at least two BOM properties
console.log("Page title is:", document.title); 
console.log("Browser window width:", window.innerWidth);
alert("Welcome! The current URL is: " + window.location.href); 


// Add DOM Event-based Validation below
function validateForm() {
  const email = document.getElementById("Email").value.trim();
  const password = document.getElementById("Password").value.trim();

  let valid = true;
  let message = "";

  if (!email.includes("@") || !email.includes(".")) {
    valid = false;
    message += "Please enter a valid email address.\n";
  }

  if (password.length < 6) {
    valid = false;
    message += "Password must be at least 6 characters long.\n";
  }

  if (!valid) {
    alert(message);
  } else {
    alert("Login successful!");
    form.reset();
  }
}


