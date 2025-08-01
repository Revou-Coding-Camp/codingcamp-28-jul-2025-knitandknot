window.onload = function() {
  const name = prompt("Hi, care to introduce yourself? Please enter your name:");
  if (name) {
    const greeting = document.getElementById("welcome-text");
    if (greeting) {
      greeting.textContent = `Hi, ${name}. Welcome to my website!`;
    }
  }
};

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = e.target.name.value;
  const date_of_birth = e.target.date_of_birth.value;
  const gender = e.target.gender.value;
  const message = e.target.message.value;

  if (name === "") {
    alert("Form cannot be empty!");
    return;
  }

  const output = document.getElementById("msg-output");
  output.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Date of Birth:</strong> ${date_of_birth}</p>
    <p><strong>Gender:</strong> ${gender}</p>
    <p><strong>Message:</strong> ${message}</p>
  `;
});

function toggleMenu() {
  const menu = document.getElementById('nav-menu');
  menu.classList.toggle('open');
}