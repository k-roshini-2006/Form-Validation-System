document.getElementById("registerForm").addEventListener("submit", function (event) {
  event.preventDefault();


  let valid = true;


 
  let fname = document.getElementById("fname").value.trim();
  let lname = document.getElementById("lname").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let agree = document.getElementById("agree").checked;


 
  document.getElementById("fnameError").textContent = "";
  document.getElementById("lnameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("passwordError").textContent = "";
  document.getElementById("agreeError").textContent = "";


 
  if (fname === "") {
    document.getElementById("fnameError").textContent = "First name is required";
    valid = false;
  }


 
  if (lname === "") {
    document.getElementById("lnameError").textContent = "Last name is required";
    valid = false;
  }


 
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    document.getElementById("emailError").textContent = "Enter a valid email";
    valid = false;
  }


 
  if (password.length < 6) {
    document.getElementById("passwordError").textContent =
      "Password must be at least 6 characters";
    valid = false;
  }




  if (!agree) {
    document.getElementById("agreeError").textContent =
      "You must agree to the terms";
    valid = false;
  }


 
  if (valid) {
    alert("Registration successful!");
  }
});


