const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const loginBox = document.getElementById("login-box");
const btnH = document.getElementById("btn");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "admin" && password === "1234") {
    message.style.color = "green";
    message.textContent = "Login successful!";
  } else {
    message.style.color = "red";
    message.textContent = "Invalid username or password";
  }
});

let pStyle = document.getElementById("message");
pStyle.style.textAlign = "center";
pStyle.style.marginTop = "10px";

let body = document.getElementById("body");
body.style.fontFamily = "Arial", "san-serif";
body.style.display = "flex";
body.style.height = "100vh";
body.style.justifyContent = "center";
body.style.alignItems = "center";
body.style.background = "#f4f4f4";


loginBox.style.background = "#fff";
loginBox.style.padding = "20px";
loginBox.style.borderRadius = "10px";
loginBox.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.1)";
loginBox.style.width = "300px";

let h2 = document.getElementById("h2");
h2.style.textAlign = "center";
h2.style.marginBottom = "20px";

let input = document.getElementById("username");
input.style.width = "80%";
input.style.padding = "10px 0px 10px 10px";
input.style.margin = "2px 0px 8px 0px";
input.style.border = "1px solid #ccc";
input.style.borderRadius = "5px";

let input2 = document.getElementById("password");
input2.style.width = "80%";
input2.style.padding = "10px 0px 10px 10px";
input2.style.margin = "2px 0px 8px 0px";
input2.style.border = "1px solid #ccc";
input2.style.borderRadius = "5px";

let btn = document.getElementById("btn");
btn.style.width = "100px";
btn.style.padding = "10px";
btn.style.marginTop ="8px";
btn.style.background = "#4CAF50";
btn.style.border = "none";
btn.style.borderRadius = "5px";
btn.style.cursor = "pointer";
btn.style.transition = "background 0.2s ease";

btnH.addEventListener('mouseenter', () => {
   btnH.style.background = "#45a049";
});
btnH.addEventListener("mouseleave", () => {
   btnH.style.background = "#4CAF50";
});
